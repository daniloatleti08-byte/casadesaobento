import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

// Função stub para notificar o n8n
async function notifyN8n(usuario: any, evento: string, detalhes?: any) {
  console.log(`[notifyN8n] Evento: ${evento} | Usuário: ${usuario.email}`, detalhes || '');
  // Futuramente: fetch('https://seu-n8n.com/webhook/cakto', { ... })
}

serve(async (req) => {
  try {
    // Apenas POST é aceito
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405 });
    }

    const payload = await req.json();
    console.log(`Recebido webhook Cakto. Evento: ${payload.event}`);

    // 1. Validação do Secret
    const expectedSecret = Deno.env.get('CAKTO_WEBHOOK_SECRET');
    if (expectedSecret && payload.secret !== expectedSecret) {
      console.warn("Secret inválido no payload da Cakto.");
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 200 }); 
    }

    // Inicializar Supabase Client com Service Role Key
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Extrair dados base do payload
    const event = payload.event; 
    const transactionId = payload.data?.transaction_id || payload.data?.id;
    const customer = payload.data?.customer || {};
    const email = customer.email;
    const nome = customer.name || 'Cliente Sem Nome';
    const cpf = customer.document || '';
    const amount = payload.data?.amount || 0;

    if (!email) {
      return new Response(JSON.stringify({ message: "Payload sem e-mail. Ignorando." }), { status: 200 });
    }

    // 2. Buscar ou Criar Usuário
    let { data: usuario, error: userError } = await supabase
      .from('usuarios')
      .select('id, email, nome')
      .eq('email', email)
      .maybeSingle();

    if (userError) throw userError;

    if (!usuario) {
      const { data: newUser, error: createError } = await supabase
        .from('usuarios')
        .insert([{ nome, email, cpf, origem: 'cakto' }])
        .select('id, email, nome')
        .single();
      
      if (createError) throw createError;
      usuario = newUser;
    }

    // --- Tratamento por tipo de Evento ---

    if (event === 'purchase_approved') {
      // Pedido
      const { data: pedido, error: pedidoError } = await supabase
        .from('pedidos')
        .insert([{
          usuario_id: usuario.id,
          valor_total: amount,
          status: 'pendente', // Mantém pendente até envio (ou poderia ser outro)
          transaction_id_cakto: transactionId,
          tipo: 'unico'
        }])
        .select('id')
        .single();

      if (pedidoError) {
        if (pedidoError.code === '23505') {
          console.log(`Pedido duplicado ignorado. Transaction: ${transactionId}`);
          return new Response(JSON.stringify({ success: true, message: 'Duplicado ignorado' }), { status: 200 });
        }
        throw pedidoError;
      }
      
      // Liberar Acessos
      await supabase.from('acessos').insert([{
        usuario_id: usuario.id,
        origem: 'Cakto Webhook'
      }]);

      await notifyN8n(usuario, event, { transactionId, amount });

    } else if (event === 'purchase_refused') {
      // Inserir tentativa recusada
      const { error: pedidoError } = await supabase
        .from('pedidos')
        .insert([{
          usuario_id: usuario.id,
          valor_total: amount,
          status: 'cancelado', // Representa recusado na nossa modelagem atual
          transaction_id_cakto: transactionId,
          tipo: 'unico'
        }]);
      
      if (pedidoError && pedidoError.code !== '23505') throw pedidoError;
      
      await notifyN8n(usuario, event, { transactionId });

    } else if (event === 'chargeback' || event === 'refund') {
      // Atualizar pedido para cancelado
      await supabase
        .from('pedidos')
        .update({ status: 'cancelado' })
        .eq('transaction_id_cakto', transactionId);

      // Revogar acesso
      await supabase
        .from('acessos')
        .update({ revogado_em: new Date().toISOString() })
        .eq('usuario_id', usuario.id)
        .is('revogado_em', null);

      await notifyN8n(usuario, event, { transactionId });

    } else if (event === 'subscription_created' || event === 'subscription_renewed') {
      const nextBilling = payload.data?.next_billing_date || null;
      
      const { data: sub, error: subError } = await supabase
        .from('assinaturas_vip')
        .select('id')
        .eq('usuario_id', usuario.id)
        .maybeSingle();
        
      if (subError) throw subError;

      if (sub) {
        await supabase
          .from('assinaturas_vip')
          .update({ status: 'ativa', proxima_cobranca: nextBilling, valor: amount })
          .eq('id', sub.id);
      } else {
        await supabase
          .from('assinaturas_vip')
          .insert([{
            usuario_id: usuario.id,
            status: 'ativa',
            proxima_cobranca: nextBilling,
            valor: amount
          }]);
      }

      await notifyN8n(usuario, event);

    } else if (event === 'subscription_canceled' || event === 'subscription_renewal_refused') {
      const novoStatus = event === 'subscription_canceled' ? 'cancelada' : 'atrasada';
      await supabase
        .from('assinaturas_vip')
        .update({ status: novoStatus })
        .eq('usuario_id', usuario.id);
        
      await notifyN8n(usuario, event, { novoStatus });
    } else {
      console.log(`Evento ${event} recebido, mas não há tratativa específica configurada.`);
    }

    return new Response(JSON.stringify({ success: true, message: 'Processado com sucesso' }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });

  } catch (err: any) {
    console.error("Erro interno no processamento do webhook:", err);
    // Retorna 200 para a Cakto conforme requisito
    return new Response(JSON.stringify({ error: err.message }), { status: 200 });
  }
});
