import { z } from 'zod';
import 'dotenv/config'
import { generateText, tool, isStepCount } from 'ai';
import { google } from "@ai-sdk/google";

const result = await generateText({
  model: google("gemini-3.1-pro-preview"),
  tools: {
    weather: tool({
      description: 'Get the weather in a location',
      inputSchema: z.object({
        location: z.string().describe('The location to get the weather for'),
      }),
      execute: async ({ location }) => ({
        location,
        temperature: 72 + Math.floor(Math.random() * 21) - 10,
      }),
    }),
  },
  stopWhen: isStepCount(5),
  prompt: 'What is the weather in mhow, madhaya pradesh, india?',
});

console.log(result);