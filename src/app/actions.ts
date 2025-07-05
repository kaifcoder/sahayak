// src/app/actions.ts
'use server';

import { z } from 'zod';
import { generateLocalContent } from '@/ai/flows/generate-local-content';
import { createDifferentiatedMaterials } from '@/ai/flows/create-differentiated-materials';
import { getExplanation } from '@/ai/flows/instant-knowledge-base';
import { generateVisualAid } from '@/ai/flows/visual-aid-design';

// Helper function to handle action results and errors
async function handleAction<TInput, TOutput>(
  action: (input: TInput) => Promise<TOutput>,
  input: TInput
): Promise<{ data?: TOutput; error?: string }> {
  try {
    const data = await action(input);
    return { data };
  } catch (e) {
    console.error(e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error };
  }
}

const localContentSchema = z.object({
  prompt: z.string().min(1, 'Prompt is required.'),
  language: z.string().min(1, 'Language is required.'),
});

export const handleGenerateLocalContent = async (formData: FormData) => {
  const validatedFields = localContentSchema.safeParse({
    prompt: formData.get('prompt'),
    language: formData.get('language'),
  });

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }

  return handleAction(generateLocalContent, validatedFields.data);
};

const differentiatedMaterialsSchema = z.object({
  photoDataUri: z.string().min(1, 'Photo is required.'),
  gradeLevels: z.string().min(1, 'Grade levels are required.'),
});

export const handleCreateDifferentiatedMaterials = async (formData: FormData) => {
  const validatedFields = differentiatedMaterialsSchema.safeParse({
    photoDataUri: formData.get('photoDataUri'),
    gradeLevels: formData.get('gradeLevels'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid input.' };
  }
  
  return handleAction(createDifferentiatedMaterials, validatedFields.data);
};

const knowledgeBaseSchema = z.object({
  question: z.string().min(1, 'Question is required.'),
  language: z.string().min(1, 'Language is required.'),
});

export const handleGetExplanation = async (formData: FormData) => {
  const validatedFields = knowledgeBaseSchema.safeParse({
    question: formData.get('question'),
    language: formData.get('language'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid input.' };
  }

  return handleAction(getExplanation, validatedFields.data);
};

const visualAidSchema = z.object({
  description: z.string().min(1, 'Description is required.'),
});

export const handleGenerateVisualAid = async (formData: FormData) => {
  const validatedFields = visualAidSchema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid input.' };
  }
  
  return handleAction(generateVisualAid, validatedFields.data);
};
