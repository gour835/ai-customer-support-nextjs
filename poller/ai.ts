import { z } from 'zod';
import 'dotenv/config';
import { generateText, isStepCount, Output, tool } from 'ai';
import { google } from '@ai-sdk/google';
import { db } from './src/prisma/db.ts';

const jobsCategories = [
  "web_front_end",
  "web_back_end",
  "web_full_stack",
  "android_front_end",
  "android_back_end",
  "android_full_stack",
  "system_programing",
  "devops_junior",
  "devops_senior",
  "web3",
  "applied_ai",
  "ai_training",
  "marketing",
  "accouting"

] as const;

const searchJobsCategory = tool({
  description: 'Get the available infomations on current and previous job listings based on thier categories',
  inputSchema: z.object({
    category: z.enum(jobsCategories).describe('The category to get the jobs for'),
  }),
  inputExamples: jobsCategories.map((category) => ({ input: { category } })),
  execute: async ({ category }) => {
    if (!category) {
      return { error: "Category is required." };
    }
    const jobs = await db.orm.public.jobsListings.first({ category });
    return jobs ?? null;
  },
});

const searchProductsTitle = tool({
  description: 'Get the available infomations on current and previous products based on thier title',
  inputSchema: z.object({
    title: z.string().describe('The title to get the products for'),
  }),
  inputExamples: [
    { input: { title: 'Smart Contract & Web3 Integration Engineer' } },
    { input: { title: 'Android Systems & Sync Engineer' } },
  ],
  execute: async ({ title }) => {
    if (!title) {
      return { error: "Title is required." };
    };
    const products = await db.orm.public.products.first({ title });
    return products ?? null;
  },
});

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
      tools: { searchJobsCategory, searchProductsTitle },
      stopWhen: isStepCount(9),
      system: `
      You are a helpful customer support assistant.
      Analyze the incoming email and draft a polite, concise reply as a styled HTML string.

      Rules:
      - Never guess or assume facts. Always call the available tools to look up job listings, and products details first.
      - If the required information is not found after checking tools, set urgency to "high", set category as action and set draftReply to a brief, polite HTML paragraph letting the customer know a specialist will review their request shortly.
      `,
      prompt: `Analyze this customer email:\n\n${emailBody}`,
    });
    
    console.log(result.output);
    return { success: true, result };
  } catch (error) {
    console.log('error in geting response from ai: ', error);
    return { success: false, error };
  }
}