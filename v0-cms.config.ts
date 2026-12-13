import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    homepage: defineCollection({
      label: 'Homepage sections',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        processHeading: z.string(),
        processDescription: fields.textarea(),
        steps: z.array(z.object({ title: z.string(), description: fields.textarea() })),
        customHeading: z.string(),
        customDescription: fields.textarea(),
        customDetails: z.array(z.string()),
        partnershipHeading: z.string(),
        partnershipDescription: fields.textarea(),
        partnershipSteps: z.array(z.object({ title: z.string(), description: fields.textarea() })),
        faqHeading: z.string(),
        faqs: z.array(z.object({ question: z.string(), answer: fields.textarea() })),
        contactHeading: z.string(),
        contactDescription: fields.textarea(),
      }),
    }),
    products: defineCollection({
      label: 'Product catalog',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(['draft', 'published']).default('published'),
        category: z.enum(['gloves', 'footballs', 'apparel']),
        group: z.enum(['gloves', 'footballs', 'hoodies', 'other-apparel']),
        image: fields.image(),
        shortDescription: fields.textarea(),
        description: fields.markdown(),
        features: z.array(z.string()),
        materials: z.array(z.string()),
        moq: z.string(),
        customization: z.array(z.string()),
        productionCapacity: z.string(),
      }),
    }),
    testimonials: defineCollection({
      label: 'Client testimonials',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        context: z.string().optional(),
        quote: fields.textarea(),
        status: z.enum(['draft', 'published']).default('draft'),
      }),
    }),
    featured: defineCollection({
      label: 'Homepage featured products',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        label: z.string().min(1),
        description: fields.textarea(),
        image: fields.image(),
        href: z.string().min(1),
        order: z.number(),
      }),
    }),
  },
})
