import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, useCdn } from '../env'

export const client = projectId 
  ? createClient({
      apiVersion,
      dataset,
      projectId,
      useCdn,
    })
  : {
      fetch: async () => null
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any;
