import { genkit, z } from "genkit";
import { googleAI } from "@genkit-ai/google-genai";
import { simpleEndpoint } from "@/lib/genkit-endpoint";
import type { Part } from "genkit";
import { ImageObjectSchema } from "@/schema";

const ai = genkit({
  plugins: [googleAI()], // set the GOOGLE_API_KEY env variable
  model: googleAI.model('gemini-2.5-flash'),
});

interface Input {
  system?: Part[]; // default: "Identify the objects in the provided image."
  imageUrl: string; // base64-encoded data uri
}

export const POST = simpleEndpoint<Input>(async ({ system, imageUrl }) => {
  const { output } = await ai.generate({
    system: system || "Identify all of the objects in the provided image.",
    prompt: [{ media: { url: imageUrl } }], // base64-encoded data uri
    output: {
      schema: z.object({
        objects: z
          .array(ImageObjectSchema)
          .describe("No maximo 3 objetos encontrados na imagem. Todos os campos devem ser preenchidos. Se não tiver certeza sobre algum campo, faça a melhor suposição possível com base na imagem."),
      }),
    },
  });

  return output;
});
