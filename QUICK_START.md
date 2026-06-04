# 🚀 Guia Rápido - ShopHub

## Primeiros Passos

### 1️⃣ Explorar o Catálogo
- Ao abrir a aplicação, você verá 12 produtos disponíveis
- Cada produto mostra: emoji, nome, descrição, preço, avaliação e estoque
- Produtos com menos de 10 unidades têm um badge vermelho "Poucas unidades"

### 2️⃣ Buscar Produtos
- Use a barra de busca no topo da página
- Digite qualquer palavra (busca em nome e descrição)
- Os resultados aparecem instantaneamente

### 3️⃣ Filtrar por Categoria
- Clique nos botões de categoria abaixo da busca:
  - **Todos** - Mostra todos os produtos
  - **Eletrônicos** - Smartphones, notebooks, tablets, monitores, smartwatches
  - **Áudio** - Fones de ouvido, caixas de som
  - **Fotografia** - Câmeras DSLR
  - **Acessórios** - Teclados, mouses, webcams
  - **Armazenamento** - HDs externos
- Combine busca + categoria para resultados precisos

### 4️⃣ Adicionar aos Favoritos
- Clique no ícone de **coração** no canto superior direito de qualquer produto
- O coração fica **vermelho** quando favoritado
- Acesse seus favoritos clicando no ícone de coração no header
- O contador mostra quantos produtos você favoritou

### 5️⃣ Adicionar ao Carrinho
- Clique no ícone de **carrinho** no produto desejado
- Uma notificação toast aparecerá confirmando a adição
- O badge no carrinho (header) mostra quantos itens você tem
- Produtos sem estoque têm o botão desabilitado

### 6️⃣ Gerenciar o Carrinho
- Clique no ícone de **carrinho no header** para ver seus itens
- Use os botões **+** e **-** para ajustar quantidades
- Clique no ícone de **lixeira** para remover um item
- O resumo lateral mostra:
  - Subtotal de cada item
  - Frete (sempre grátis)
  - **Total** destacado em roxo

### 7️⃣ Finalizar Compra
- No carrinho, clique em **"Finalizar Compra"**
- Preencha o formulário completo:

**Informações Pessoais:**
- Nome completo
- Email

**Endereço de Entrega:**
- Endereço completo
- Cidade
- CEP (formato: 00000-000)

**Pagamento:**
- Número do cartão (16 dígitos)
- Validade (MM/AA)
- CVV (3 dígitos)

### 8️⃣ Confirmar Pedido
- Revise o resumo do pedido na lateral direita
- Clique em **"Pagar R$ XXX.XX"**
- Aguarde o processamento (2 segundos - simulado)
- Veja a tela de confirmação com:
  - ✅ Mensagem de sucesso
  - 📧 Email de confirmação
  - 🎫 Número do pedido único
- Seu carrinho será limpo automaticamente

### 9️⃣ Continuar Comprando
- Após a compra, clique em **"Continuar Comprando"**
- Volte para o catálogo e explore mais produtos
- Seus favoritos são mantidos!

## ⌨️ Atalhos e Dicas

### Navegação Rápida
- **Header** → Clique no logo "🛍️ ShopHub" para voltar ao catálogo
- **Carrinho** → Badge vermelho mostra total de itens
- **Favoritos** → Coração vermelho quando há favoritos

### Experiência Otimizada
- ✨ **Todas as suas escolhas são salvas** - Feche e abra o navegador, seus dados permanecem
- 🔄 **Atualizações instantâneas** - Qualquer mudança reflete em tempo real
- 📱 **100% Responsivo** - Use em celular, tablet ou desktop
- 🎨 **Animações suaves** - Interface moderna e agradável

### Validações Automáticas
- ⚠️ Não pode adicionar mais itens do que há em estoque
- ⚠️ Todos os campos do checkout são obrigatórios
- ⚠️ Email precisa ter formato válido
- ⚠️ Carrinho vazio não permite checkout

## 🎯 Casos de Uso

### Cenário 1: Compra Rápida
1. Entre na loja
2. Clique em "Adicionar ao carrinho" em 2-3 produtos
3. Vá ao carrinho
4. Clique em "Finalizar Compra"
5. Preencha os dados
6. Confirme

**Tempo estimado:** 2 minutos

### Cenário 2: Exploração Detalhada
1. Busque por "smartphone"
2. Adicione aos favoritos os que gostar
3. Filtre por categoria "Eletrônicos"
4. Compare produtos
5. Adicione ao carrinho os escolhidos
6. Ajuste quantidades
7. Finalize a compra

**Tempo estimado:** 5 minutos

### Cenário 3: Lista de Desejos
1. Navegue pelo catálogo
2. Clique no coração de 5-6 produtos
3. Acesse a página de Favoritos
4. Adicione ao carrinho direto dos favoritos
5. Finalize

**Tempo estimado:** 3 minutos

## 📊 Entendendo os Dados

### Produtos Disponíveis
- **Total:** 12 produtos
- **Preços:** R$ 349,99 a R$ 7.899,99
- **Categorias:** 5 diferentes
- **Estoques:** Variam de 5 a 40 unidades

### Informações Persistidas
- ✅ **Carrinho** - Salvo no LocalStorage
- ✅ **Favoritos** - Salvo no LocalStorage
- ❌ **Busca/Filtros** - Resetam ao recarregar (comportamento intencional)
- ❌ **Pedidos** - Simulados (não salvos)

## 🔧 Funcionalidades Avançadas

### Toast de Notificação
- Aparece ao adicionar produtos
- Mostra nome do produto
- Desaparece após 3 segundos
- Pode ser fechado manualmente

### Resumo Dinâmico
- Atualiza em tempo real
- Mostra frete grátis
- Destaca total em roxo
- Sticky no scroll (desktop)

### Estados de Loading
- Botão desabilitado durante processamento
- Spinner animado
- Texto "Processando..."
- Previne múltiplos cliques

## 🎨 Personalização Visual

### Cores Principais
- **Roxo:** #9333ea (botões, destaques)
- **Azul:** #3b82f6 (gradientes)
- **Vermelho:** Para favoritos e badges
- **Verde:** Para frete grátis e sucesso

### Gradientes
- **Header:** Roxo → Azul
- **Botões:** Roxo → Azul
- **Cards:** Roxo claro → Azul claro

## 💡 Dicas de Teste

### Teste a Busca
- Digite "phone" → Encontra "Smartphone"
- Digite "câmera" → Encontra produtos de fotografia
- Combine com filtros de categoria

### Teste o Carrinho
- Adicione 10 unidades de um produto com estoque baixo
- Tente adicionar mais (botão deve desabilitar)
- Remova itens e veja o total atualizar

### Teste a Persistência
1. Adicione itens ao carrinho
2. Adicione favoritos
3. Feche o navegador
4. Abra novamente
5. Tudo deve estar lá!

### Teste o Checkout
- Deixe campos vazios (não permitirá envio)
- Preencha tudo e confirme
- Veja a animação de processamento
- Observe o carrinho sendo limpo

## 🚨 Solução de Problemas

### Carrinho não salva?
- Verifique se o LocalStorage está habilitado no navegador
- Limpe o cache e tente novamente

### Produtos não aparecem?
- Limpe os filtros (clique em "Todos")
- Limpe a busca

### Checkout não funciona?
- Verifique se preencheu todos os campos obrigatórios
- Certifique-se de que o carrinho não está vazio

## 📱 Testando em Dispositivos

### Mobile (até 640px)
- 1 produto por linha
- Header compacto
- Resumo abaixo dos itens

### Tablet (641px - 1024px)
- 2 produtos por linha
- Layout adaptado

### Desktop (1025px+)
- 3-4 produtos por linha
- Sidebar sticky
- Experiência completa

---

## 🎉 Pronto para Começar!

Abra a aplicação e comece a explorar. Não há limites - adicione quantos produtos quiser, teste todas as funcionalidades e veja a magia do React com Context API em ação!

**Boa compra! 🛍️**
