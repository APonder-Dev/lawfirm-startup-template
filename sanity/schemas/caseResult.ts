import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'caseResult',
  title: 'Case Result',
  type: 'document',
  fields: [
    defineField({ name: 'amount', title: 'Amount / Verdict', type: 'string', description: 'e.g. "$1.2M" or "Not Guilty"' }),
    defineField({ name: 'label', title: 'Case Type Label', type: 'string', description: 'e.g. "Car Accident Settlement"' }),
    defineField({ name: 'description', title: 'Brief Description', type: 'text', rows: 2 }),
    defineField({ name: 'order', title: 'Sort Order', type: 'number' }),
  ],
  preview: {
    select: { title: 'amount', subtitle: 'label' },
  },
  orderings: [{ title: 'Sort Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
})
