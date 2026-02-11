import { z } from "genkit";

export const ImageObjectSchema = z.object({
  name: z.string().describe("Pequena descrição do objeto, escreva em português"),
  description: z
    .string()
    .describe("Descrição detalhada do objeto completo, escreva em português"),
  
  isCar: z.boolean().describe("informe: é carro?").nullish(),
});

export type ImageObject = z.infer<typeof ImageObjectSchema>;
