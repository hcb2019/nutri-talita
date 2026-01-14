import { defineField, defineType } from 'sanity'

export const profile = defineType({
  name: 'profile',
  title: 'Perfil',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Título (Ex: Nutricionista Funcional)',
      type: 'string',
    }),
    defineField({
      name: 'crn',
      title: 'CRN',
      type: 'string',
    }),
    defineField({
      name: 'bio',
      title: 'Biografia',
      type: 'text',
    }),
    defineField({
      name: 'instagram',
      title: 'Link Instagram',
      type: 'url',
    }),
    defineField({
      name: 'whatsapp',
      title: 'Link WhatsApp',
      type: 'url',
    }),
  ],
})
