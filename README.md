# 🚗 Busca em Imagem - Detector de Carros com IA

Um protótipo de aplicação web que utiliza inteligência artificial do Google Gemini para analisar imagens e identificar se contém carros, fornecendo descrições detalhadas dos objetos encontrados.

## 🎯 Funcionalidades

- **Upload de Imagens**: Interface intuitiva para carregar imagens do seu dispositivo
- **Análise por IA**: Utiliza o modelo Gemini 2.5 Flash da Google para análise inteligente
- **Detecção de Carros**: Identifica automaticamente se os objetos na imagem são carros
- **Descrições Detalhadas**: Fornece nome e descrição completa de cada objeto identificado
- **Interface Moderna**: Design responsivo com modo claro/escuro

## 🎥 Demonstração

[📹 Veja o vídeo de demonstração aqui](./public/images/Gravando%202026-02-11%20201322.mp4)

_Vídeo demonstrando o funcionamento da aplicação em tempo real - análise de imagens e detecção de carros com IA_

## 🛠️ Tecnologias Utilizadas

- **Next.js 15** - Framework React para produção
- **TypeScript** - Tipagem estática para código mais seguro
- **Genkit** - Framework para integração com IA generativa
- **Google Gemini 2.5 Flash** - Modelo de IA para análise de imagens
- **Tailwind CSS** - Estilização moderna e responsiva

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Chave de API do Google AI Studio

## 🚀 Como Executar

1. **Clone o repositório**

```bash
git clone https://github.com/SEU_USUARIO/BuscaEmImagem.git
cd BuscaEmImagem
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure a chave de API**

Crie um arquivo `.env.local` na raiz do projeto:

```env
GOOGLE_API_KEY=sua_chave_aqui
```

Para obter sua chave de API, acesse: https://aistudio.google.com/app/apikey

4. **Execute o servidor de desenvolvimento**

```bash
npm run dev
```

5. **Acesse a aplicação**

Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## 📖 Como Usar

1. Clique no botão "Escolher Imagem" e selecione uma foto do seu dispositivo
2. Clique em "Analisar Imagem com IA"
3. Aguarde alguns segundos enquanto a IA processa a imagem
4. Visualize os resultados com:
   - Nome do objeto identificado
   - Descrição detalhada
   - Indicador visual se é um carro (🚗) ou não (❌)

## 🎨 Interface

A aplicação possui uma interface limpa e moderna com:

- Área de upload com drag-and-drop visual
- Preview da imagem selecionada
- Cards elegantes para exibir os resultados
- Badges coloridos para indicação de carros
- Suporte a modo escuro

## 📁 Estrutura do Projeto

```
BuscaEmImagem/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── identify-objects/
│   │   │       └── route.ts        # API endpoint para análise
│   │   ├── page.tsx                # Página principal
│   │   └── layout.tsx              # Layout da aplicação
│   ├── lib/
│   │   └── genkit-endpoint.ts      # Utilitário para endpoints
│   └── schema.ts                   # Schema TypeScript dos objetos
├── public/
│   └── images/                     # Pasta para armazenar imagens
└── .env.local                      # Variáveis de ambiente (não versionado)
```

## 🧠 Como Funciona

1. O usuário faz upload de uma imagem
2. A imagem é convertida para base64 e enviada para a API
3. A API utiliza o Genkit para se comunicar com o Google Gemini
4. O modelo analisa a imagem e retorna objetos identificados
5. Para cada objeto, a IA determina:
   - Nome curto e descritivo
   - Descrição detalhada
   - Se é ou não um carro
6. Os resultados são exibidos de forma visual e organizada

## 🔒 Segurança

- A chave de API é armazenada em `.env.local` e não é versionada no Git
- As imagens são processadas apenas no cliente e na API, não sendo armazenadas

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

## 📄 Licença

Este é um projeto de protótipo educacional.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando Next.js e Google Gemini AI

---

**Nota**: Este é um protótipo para demonstração de integração com IA. Para uso em produção, considere adicionar validações adicionais, tratamento de erros mais robusto e otimizações de performance.
