# Busca Em Imagem

Aplicação Next.js com IA para análise e identificação de objetos em imagens usando Google Gemini via Genkit.

## Funcionalidades

- Upload de imagens
- Visualização da imagem carregada
- Análise de imagens com IA (Google Gemini)
- Identificação de objetos na imagem com:
  - Nome e descrição detalhada
  - Texto presente no objeto
  - Cores predominantes
  - Bounding box (coordenadas)
- Interface responsiva com Tailwind CSS
- Suporte a modo escuro

## Configuração

1. Instale as dependências:
```bash
npm install
```

2. Configure a chave da API do Google AI:
   - Obtenha sua chave em [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
   - Crie um arquivo `.env.local` na raiz do projeto
   - Adicione: `GOOGLE_API_KEY=sua_chave_aqui`

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## Tecnologias

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Genkit
- Google Gemini 2.0 Flash
