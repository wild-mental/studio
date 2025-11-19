'use server';

/**
 * @fileOverview Generates a business plan draft in Markdown format based on user inputs.
 *
 * - generateDraft - A function that generates the draft.
 * - AIDraftGenerationInput - The input type for the generateDraft function.
 * - AIDraftGenerationOutput - The return type for the generateDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDraftGenerationInputSchema = z.object({
  itemOverview: z.string().describe('Overview of the business item.'),
  marketAnalysis: z.string().describe('Analysis of the target market.'),
  realizationPlan: z.string().describe('Plan for realizing the business.'),
  financialPlan: z.string().describe('Financial projections for the business.'),
  pmfDiagnosis: z.string().describe('Product-Market Fit diagnosis.'),
});
export type AIDraftGenerationInput = z.infer<typeof AIDraftGenerationInputSchema>;

const AIDraftGenerationOutputSchema = z.object({
  draft: z.string().describe('The generated business plan draft in Markdown format.'),
});
export type AIDraftGenerationOutput = z.infer<typeof AIDraftGenerationOutputSchema>;

export async function generateDraft(input: AIDraftGenerationInput): Promise<AIDraftGenerationOutput> {
  return generateDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDraftGenerationPrompt',
  input: {schema: AIDraftGenerationInputSchema},
  output: {schema: AIDraftGenerationOutputSchema},
  prompt: `You are an AI assistant specialized in drafting business plans for early-stage startups. Based on the information provided, create a well-structured business plan in Markdown format.

  Item Overview: {{{itemOverview}}}
  Market Analysis: {{{marketAnalysis}}}
  Realization Plan: {{{realizationPlan}}}
  Financial Plan: {{{financialPlan}}}
  PMF Diagnosis: {{{pmfDiagnosis}}}

  Ensure the business plan includes the following sections:

  # Executive Summary
  [Write a concise summary of the entire business plan.]

  # Company Description
  [Describe the company, its mission, and its goals.]

  # Products and Services
  [Explain the products or services offered by the company.]

  # Market Analysis
  [Analyze the target market, including market size, trends, and competition.]

  # Marketing and Sales Strategy
  [Outline the marketing and sales strategies to reach the target market.]

  # Operations Plan
  [Describe the operational aspects of the business, including production, logistics, and technology.]

  # Management Team
  [Introduce the management team and their relevant experience.]

  # Financial Plan
  [Present the financial projections, including revenue forecasts, expense budgets, and funding requirements.]

  # Appendix
  [Include any supporting documents or additional information.]`,
});

const generateDraftFlow = ai.defineFlow(
  {
    name: 'generateDraftFlow',
    inputSchema: AIDraftGenerationInputSchema,
    outputSchema: AIDraftGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
