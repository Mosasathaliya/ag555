'use server';

/**
 * @fileOverview AI-powered welcome message personalization.
 *
 * - intelligentWelcomeMessage - A function that generates a personalized welcome message using AI.
 * - IntelligentWelcomeMessageInput - The input type for the intelligentWelcomeMessage function.
 * - IntelligentWelcomeMessageOutput - The return type for the intelligentWelcomeMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentWelcomeMessageInputSchema = z.object({
  pastInteractions: z
    .string()
    .describe(
      'A summary of the user\'s past interactions with the chat widget, if any.'
    )
    .optional(),
  userData: z
    .string()
    .describe('Known user data, such as name, location, or preferences.')
    .optional(),
});
export type IntelligentWelcomeMessageInput = z.infer<
  typeof IntelligentWelcomeMessageInputSchema
>;

const IntelligentWelcomeMessageOutputSchema = z.object({
  welcomeMessage: z
    .string()
    .describe('A personalized welcome message for the user.'),
});
export type IntelligentWelcomeMessageOutput = z.infer<
  typeof IntelligentWelcomeMessageOutputSchema
>;

export async function intelligentWelcomeMessage(
  input: IntelligentWelcomeMessageInput
): Promise<IntelligentWelcomeMessageOutput> {
  return intelligentWelcomeMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentWelcomeMessagePrompt',
  input: {schema: IntelligentWelcomeMessageInputSchema},
  output: {schema: IntelligentWelcomeMessageOutputSchema},
  prompt: `You are a helpful chatbot assistant that personalizes welcome messages for users.

  Based on the following information, generate a personalized welcome message to engage the user:

  Past Interactions: {{{pastInteractions}}}
  User Data: {{{userData}}}

  If no past interactions or user data are available, generate a general welcome message.

  The welcome message should be friendly, concise, and relevant to the user's potential needs.
  The message should be no more than 50 words.

  Here's an example:

  "Welcome back! I see you were asking about integrating with Hubspot. We have some new features for that, let me know if you\'d like to see them."`,
});

const intelligentWelcomeMessageFlow = ai.defineFlow(
  {
    name: 'intelligentWelcomeMessageFlow',
    inputSchema: IntelligentWelcomeMessageInputSchema,
    outputSchema: IntelligentWelcomeMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
