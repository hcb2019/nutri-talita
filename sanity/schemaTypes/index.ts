import { type SchemaTypeDefinition } from 'sanity'
import { coupon } from './coupon'
import { profile } from './profile'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [coupon, profile],
}
