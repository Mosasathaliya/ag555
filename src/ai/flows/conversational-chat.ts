'use server';

/**
 * @fileOverview A conversational chat AI agent.
 *
 * - conversationalChat - A function that handles the conversational chat process.
 * - ConversationalChatInput - The input type for the conversationalChat function.
 * - ConversationalChatOutput - The return type for the conversationalChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConversationalChatInputSchema = z.object({
  message: z.string().describe('The user message to respond to.'),
});
export type ConversationalChatInput = z.infer<typeof ConversationalChatInputSchema>;

const ConversationalChatOutputSchema = z.object({
  response: z.string().describe('The AI-generated response.'),
});
export type ConversationalChatOutput = z.infer<typeof ConversationalChatOutputSchema>;

export async function conversationalChat(input: ConversationalChatInput): Promise<ConversationalChatOutput> {
  return conversationalChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'conversationalChatPrompt',
  input: {schema: ConversationalChatInputSchema},
  output: {schema: ConversationalChatOutputSchema},
  prompt: `You are a helpful and friendly chatbot assistant. Respond to the user's message in a conversational manner.

  User Message: {{{message}}}
  `,
});

const conversationalChatFlow = ai.defineFlow(
  {
    name: 'conversationalChatFlow',
    inputSchema: ConversationalChatInputSchema,
    outputSchema: ConversationalChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
