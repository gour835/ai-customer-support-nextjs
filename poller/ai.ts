import { z } from 'zod';
import 'dotenv/config';
import { generateText, Output } from 'ai';
import { google } from '@ai-sdk/google';

const emailBody = `
Hi Support,
My order #ORD-9921 arrived damaged today. Can I get a replacement shipped to Indore?
Thanks,
Rahul
`;
const result = await generateText({
  model: google('gemini-3.5-flash-lite'),
  output: Output.object({
    schema: z.object({
      category: z.enum(['refund', 'replacement', 'billing', 'general']),
      orderId: z.string().nullable(),
      city: z.string().nullable(),
      urgency: z.enum(['low', 'medium', 'high']),
      draftReply: z.string(),
    }),
  }),
  system: 'You are a helpful customer support assistant. Analyze the email and draft a polite, concise reply.',
  prompt: `Analyze this customer email:\n\n${emailBody}`,
});

console.log(result.output);