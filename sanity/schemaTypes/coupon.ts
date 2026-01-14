import { defineField, defineType } from 'sanity'

export const coupon = defineType({
  name: 'coupon',
  title: 'Cupom',
  type: 'document',
  fields: [
    defineField({
      name: 'brand',
      title: 'Nome da Marca',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descrição Curta',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'code',
      title: 'Código do Cupom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'discount',
      title: 'Texto do Desconto (ex: 10% OFF)',
      type: 'string',
    }),
    defineField({
      name: 'link',
      title: 'Link de Afiliado',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'color',
      title: 'Cor de Fundo (Tailwind Class)',
      type: 'string',
      description: 'Ex: bg-blue-100, bg-green-100. Se vazio, usa padrão.',
    }),
    defineField({
        name: 'isActive',
        title: 'Ativo?',
        type: 'boolean',
        initialValue: true
    })
  ],
})
