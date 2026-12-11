import { z } from 'zod';
import 'dotenv/config';
import { generateText, Output } from 'ai';
import { google } from '@ai-sdk/google';

export async function getAiEmailResponse(emailBody: string) {
  try {
    const result = await generateText({
      model: google('gemini-3.5-flash-lite'),
      output: Output.object({
        schema: z.object({
          category: z.enum(['complaint', 'action', 'general']),
          urgency: z.enum(['low', 'medium', 'high']),
          draftReply: z.string(),
        }),
      }),
      system: 'You are a helpful customer support assistant. Analyze the email and draft a polite, concise reply in html string with some stylings.',
      prompt: `Analyze this customer email:\n\n${emailBody}`,
    });

    console.log(result.output);
    return { success: true, result };
  } catch (error) {
    console.log('error in geting response from ai: ', error);
    return {success: false, error};
  }
}