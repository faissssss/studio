import { config } from 'dotenv';
config();

import '@/ai/flows/recipe-summarization.ts';
import '@/ai/flows/recipe-assistant.ts';
import '@/ai/flows/meal-plan-generator.ts';