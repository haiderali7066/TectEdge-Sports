import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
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
