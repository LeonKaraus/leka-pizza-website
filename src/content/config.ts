import { defineCollection, z } from 'astro:content';

/**
 * Recipe Collection Schema
 * Defines the structure and validation for recipe markdown files
 */
const recipesCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    // Basic recipe information
    title: z.string(),
    description: z.string(),

    // Image handling with Astro's image() helper for optimization
    // Note: SVG images are dimensionless and will be validated differently
    image: image(),

    // Alt text for accessibility
    imageAlt: z.string(),

    // Time information in minutes
    prepTime: z.number().int().positive(),
    cookTime: z.number().int().positive(),

    // Difficulty level with strict enum
    difficulty: z.enum(['easy', 'medium', 'hard']),

    // Serving size
    servings: z.number().int().positive().default(4),

    // Tags for filtering and categorization
    tags: z.array(z.string()),

    // Ingredients list with amounts
    ingredients: z.array(z.object({
      item: z.string(),
      amount: z.string(),
    })),

    // Publication date
    publishedAt: z.date(),

    // Optional featured flag for homepage
    featured: z.boolean().default(false),
  }),
});

/**
 * Export collections to make them available throughout the app
 */
export const collections = {
  'recipes': recipesCollection,
};
