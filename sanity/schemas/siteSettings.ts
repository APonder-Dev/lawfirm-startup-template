import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Firm Name', type: 'string' }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'string' }),
    defineField({
      name: 'officeHours',
      title: 'Office Hours',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', type: 'string', title: 'Eyebrow Text' }),
        defineField({ name: 'heading', type: 'string', title: 'Heading' }),
        defineField({ name: 'subheading', type: 'text', title: 'Subheading' }),
        defineField({
          name: 'highlights',
          title: 'Highlights',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              { name: 'value', type: 'string', title: 'Value' },
              { name: 'label', type: 'string', title: 'Label' },
            ],
          }],
        }),
      ],
    }),
    defineField({
      name: 'about',
      title: 'About Section',
      type: 'object',
      fields: [
        defineField({ name: 'heading', type: 'string', title: 'Heading' }),
        defineField({ name: 'body', type: 'text', title: 'Body Text' }),
        defineField({
          name: 'features',
          title: 'Feature Items',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              { name: 'title', type: 'string', title: 'Title' },
              { name: 'description', type: 'text', title: 'Description' },
            ],
          }],
        }),
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Stats Bar',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'value', type: 'string', title: 'Value' },
          { name: 'label', type: 'string', title: 'Label' },
        ],
      }],
    }),
    defineField({
      name: 'process',
      title: 'Process Steps',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'step', type: 'string', title: 'Step Number' },
          { name: 'title', type: 'string', title: 'Title' },
          { name: 'description', type: 'text', title: 'Description' },
        ],
      }],
    }),
    defineField({
      name: 'testimonial',
      title: 'Featured Testimonial',
      type: 'object',
      fields: [
        defineField({ name: 'quote', type: 'text', title: 'Quote' }),
        defineField({ name: 'attribution', type: 'string', title: 'Attribution' }),
      ],
    }),
    defineField({
      name: 'awards',
      title: 'Awards & Recognition',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string', title: 'Award Title' },
          { name: 'organization', type: 'string', title: 'Awarding Organization' },
          { name: 'year', type: 'string', title: 'Year' },
          { name: 'logo', type: 'image', title: 'Logo / Badge' },
        ],
        preview: { select: { title: 'title', subtitle: 'organization' } },
      }],
    }),
    defineField({
      name: 'secondCta',
      title: 'Second CTA Section',
      type: 'object',
      fields: [
        defineField({ name: 'heading', type: 'string', title: 'Heading' }),
        defineField({ name: 'body', type: 'text', title: 'Body Text' }),
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      fields: [
        defineField({ name: 'disclaimer', type: 'text', title: 'Disclaimer Text' }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Social',
      type: 'object',
      fields: [
        defineField({ name: 'title', type: 'string', title: 'Meta Title' }),
        defineField({ name: 'description', type: 'text', title: 'Meta Description' }),
        defineField({ name: 'ogImage', type: 'image', title: 'Default OG Image (1200×630)' }),
      ],
    }),
  ],
})
