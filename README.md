# 🛍️ ShopHub - E-commerce Completo

Um e-commerce completo desenvolvido com React, Context API e LocalStorage, demonstrando gerenciamento avançado de estado e arquitetura de componentes.

![Status](https://img.shields.io/badge/status-active-success.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)
![TypeScript](https://img.shields.io/badge/typescript-100%25-blue.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 📚 Documentação Completa

Este projeto inclui documentação detalhada em 5 arquivos:

1. **[README.md](README.md)** - Este arquivo (visão geral)
2. **[FEATURES.md](FEATURES.md)** - Funcionalidades detalhadas
3. **[USAGE_EXAMPLES.md](USAGE_EXAMPLES.md)** - Exemplos de código e uso do Context
4. **[QUICK_START.md](QUICK_START.md)** - Guia rápido para começar a usar
5. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Arquitetura técnica do projeto
6. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Resumo completo do projeto

---

## ✨ Funcionalidades

### 📦 Catálogo de Produtos
- Grid responsivo de produtos
- 12 produtos pré-cadastrados em diferentes categorias
- Exibição de informações completas (preço, avaliação, estoque)
- Indicadores visuais para produtos com estoque baixo

### 🔍 Sistema de Busca
- Busca em tempo real por nome e descrição
- Filtragem por categorias (Eletrônicos, Áudio, Fotografia, Acessórios, Armazenamento)
- Contador de resultados encontrados
- Interface intuitiva com feedback visual

### 🛒 Carrinho de Compras
- Adicionar/remover produtos
- Controle de quantidade com validação de estoque
- Cálculo automático de totais
- Persistência com LocalStorage
- Resumo detalhado do pedido
- Badge com contador de itens no header

### ❤️ Lista de Favoritos
- Marcar/desmarcar produtos favoritos
- Visualização dedicada de favoritos
- Persistência com LocalStorage
- Contador visual no header
- Animações ao adicionar/remover

### 💳 Checkout Simulado
- Formulário completo de checkout
- Validação de campos obrigatórios
- Informações pessoais
- Endereço de entrega
- Dados de pagamento
- Animação de processamento
- Tela de confirmação com número de pedido
- Limpeza automática do carrinho após compra

## 🛠️ Tecnologias Utilizadas

- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **Context API** - Gerenciamento de estado global
- **LocalStorage** - Persistência de dados
- **Lucide React** - Ícones
- **Vite** - Build tool

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.tsx         # Cabeçalho com busca e navegação
│   ├── Catalog.tsx        # Catálogo de produtos
│   ├── ProductCard.tsx    # Card individual de produto
│   ├── Cart.tsx           # Carrinho de compras
│   ├── Favorites.tsx      # Lista de favoritos
│   └── Checkout.tsx       # Processo de checkout
├── context/
│   └── AppContext.tsx     # Context API com estado global
├── types/
│   └── index.ts           # Interfaces TypeScript
├── App.tsx                # Componente principal
└── main.tsx               # Entry point
```

## 🎯 Demonstração de Conceitos

### Context API
- Provider centralizado para estado global
- Custom hooks para acesso ao contexto
- Separação de lógica de negócio

### Gerenciamento de Estado
- Estado local com useState
- Estado global com Context API
- Persistência com LocalStorage
- Sincronização automática

### Componentes
- Componentização eficiente
- Props tipadas com TypeScript
- Reutilização de código
- Composição de componentes

### LocalStorage
- Persistência do carrinho
- Persistência dos favoritos
- Recuperação automática ao recarregar
- Sincronização em tempo real

## 🚀 Como Usar

1. **Explorar Catálogo**: Navegue pelos produtos disponíveis
2. **Buscar**: Use a barra de busca para encontrar produtos específicos
3. **Filtrar**: Clique nas categorias para filtrar produtos
4. **Favoritar**: Clique no ícone de coração para adicionar aos favoritos
5. **Adicionar ao Carrinho**: Clique no ícone de carrinho no produto
6. **Gerenciar Carrinho**: Ajuste quantidades ou remova itens
7. **Finalizar Compra**: Preencha o formulário de checkout
8. **Confirmar**: Veja a confirmação do pedido

## 💡 Destaques Técnicos

- ✅ Totalmente tipado com TypeScript
- ✅ Responsivo para todos os dispositivos
- ✅ Persistência de dados sem backend
- ✅ Validações de formulário
- ✅ Feedback visual para todas as ações
- ✅ Animações suaves
- ✅ Código limpo e organizado
- ✅ Componentização eficiente
- ✅ Gestão de estado profissional

## 🎨 Design

- Interface moderna e intuitiva
- Gradientes visuais atraentes
- Animações suaves
- Feedback visual constante
- Ícones expressivos
- Scrollbar customizada
- Sistema de cores consistente

## 📝 Notas

Este projeto demonstra um domínio completo de:
- Gerenciamento de estado com Context API
- Persistência de dados com LocalStorage
- Arquitetura de componentes React
- TypeScript para type safety
- Formulários e validações
- UX/UI design responsivo
