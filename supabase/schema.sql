-- ======================================================
-- SUPABASE SCHEMA - CASA DE SÃO BENTO PAINEL
-- ======================================================

-- 1. ENUMS
CREATE TYPE papel_usuario AS ENUM ('comum', 'vip', 'admin');
CREATE TYPE tipo_produto AS ENUM ('digital', 'fisico');
CREATE TYPE status_pedido AS ENUM ('pendente', 'em_separacao', 'enviado', 'entregue', 'cancelado');
CREATE TYPE tipo_pedido AS ENUM ('unico', 'assinatura');
CREATE TYPE status_assinatura AS ENUM ('ativa', 'cancelada', 'atrasada');
CREATE TYPE tipo_conteudo_diario AS ENUM ('oracao', 'palavra');
CREATE TYPE tipo_devocional AS ENUM ('novena', 'jornada', 'oracao', 'meditacao');
CREATE TYPE status_devocional AS ENUM ('rascunho', 'publicado');
CREATE TYPE tipo_post AS ENUM ('pedido_oracao', 'testemunho', 'comentario');
CREATE TYPE status_post AS ENUM ('pendente', 'aprovado');
CREATE TYPE tipo_cupom AS ENUM ('percentual', 'fixo');

-- 2. TABELAS

-- Usuários
CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    telefone TEXT,
    cpf TEXT,
    papel papel_usuario DEFAULT 'comum',
    origem TEXT,
    data_cadastro TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Produtos
CREATE TABLE produtos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome TEXT NOT NULL,
    tipo tipo_produto NOT NULL,
    categoria TEXT,
    preco DECIMAL(10,2) NOT NULL,
    preco_vip DECIMAL(10,2),
    estoque INT DEFAULT 0,
    sku TEXT UNIQUE,
    arquivo_url TEXT,
    status TEXT DEFAULT 'ativo'
);

-- Pedidos
CREATE TABLE pedidos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    valor_total DECIMAL(10,2) NOT NULL,
    status status_pedido DEFAULT 'pendente',
    transaction_id_cakto TEXT UNIQUE, -- Constraint UNIQUE para evitar duplicidade do webhook
    tipo tipo_pedido NOT NULL,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Itens do Pedido
CREATE TABLE pedido_itens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pedido_id UUID REFERENCES pedidos(id) ON DELETE CASCADE,
    produto_id UUID REFERENCES produtos(id) ON DELETE SET NULL,
    quantidade INT NOT NULL DEFAULT 1,
    preco_unitario DECIMAL(10,2) NOT NULL
);

-- Acessos (Produtos Digitais liberados)
CREATE TABLE acessos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    produto_id UUID REFERENCES produtos(id) ON DELETE CASCADE,
    data_liberacao TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    revogado_em TIMESTAMP WITH TIME ZONE,
    origem TEXT
);

-- Assinaturas VIP
CREATE TABLE assinaturas_vip (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    status status_assinatura DEFAULT 'ativa',
    data_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    proxima_cobranca TIMESTAMP WITH TIME ZONE,
    valor DECIMAL(10,2) NOT NULL
);

-- Conteúdo Diário (Tela de Início do App)
CREATE TABLE conteudo_diario (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tipo tipo_conteudo_diario NOT NULL,
    texto TEXT NOT NULL,
    data_exibicao DATE NOT NULL UNIQUE
);

-- Devocionais
CREATE TABLE devocionais (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tipo tipo_devocional NOT NULL,
    titulo TEXT NOT NULL,
    conteudo TEXT NOT NULL,
    status status_devocional DEFAULT 'rascunho',
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Comunidade Posts
CREATE TABLE comunidade_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    tipo tipo_post NOT NULL,
    texto TEXT NOT NULL,
    status status_post DEFAULT 'pendente',
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Banners
CREATE TABLE banners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    imagem_url TEXT NOT NULL,
    link TEXT,
    ativo BOOLEAN DEFAULT true,
    ordem INT DEFAULT 0
);

-- Cupons
CREATE TABLE cupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo TEXT UNIQUE NOT NULL,
    tipo tipo_cupom NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    limite_uso INT,
    usos_atuais INT DEFAULT 0,
    ativo BOOLEAN DEFAULT true
);

-- ======================================================
-- 3. SEGURANÇA (ROW LEVEL SECURITY - RLS)
-- ======================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE produtos ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedido_itens ENABLE ROW LEVEL SECURITY;
ALTER TABLE acessos ENABLE ROW LEVEL SECURITY;
ALTER TABLE assinaturas_vip ENABLE ROW LEVEL SECURITY;
ALTER TABLE conteudo_diario ENABLE ROW LEVEL SECURITY;
ALTER TABLE devocionais ENABLE ROW LEVEL SECURITY;
ALTER TABLE comunidade_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE cupons ENABLE ROW LEVEL SECURITY;

-- Política geral: Apenas Administradores autenticados têm acesso total via painel
-- No caso do painel, qualquer pessoa autenticada via supabase auth de e-mail é considerada admin.
-- O Webhook ignora isso pois usará a Service Role Key.

CREATE POLICY "Admin tem acesso total aos usuarios" ON usuarios FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos produtos" ON produtos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos pedidos" ON pedidos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos pedido_itens" ON pedido_itens FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos acessos" ON acessos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total as assinaturas" ON assinaturas_vip FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total ao conteudo_diario" ON conteudo_diario FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos devocionais" ON devocionais FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos posts" ON comunidade_posts FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos banners" ON banners FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin tem acesso total aos cupons" ON cupons FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ======================================================
-- 4. STORAGE (BUCKETS & POLÍTICAS)
-- ======================================================

-- Criação de Buckets
INSERT INTO storage.buckets (id, name, public) 
VALUES 
  ('produtos', 'produtos', true),
  ('banners', 'banners', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de Storage para Produtos
CREATE POLICY "Imagens de produtos sao publicas" ON storage.objects FOR SELECT USING (bucket_id = 'produtos');
CREATE POLICY "Apenas admins inserem imagens de produtos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'produtos');
CREATE POLICY "Apenas admins atualizam imagens de produtos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'produtos');
CREATE POLICY "Apenas admins deletam imagens de produtos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'produtos');

-- Políticas de Storage para Banners
CREATE POLICY "Imagens de banners sao publicas" ON storage.objects FOR SELECT USING (bucket_id = 'banners');
CREATE POLICY "Apenas admins inserem imagens de banners" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'banners');
CREATE POLICY "Apenas admins atualizam imagens de banners" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'banners');
CREATE POLICY "Apenas admins deletam imagens de banners" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'banners');
