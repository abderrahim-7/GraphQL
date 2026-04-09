import { gql } from '@apollo/client';
import { client } from './client';

export async function getCategories(page = 1, limit = 100): Promise<string[]> {
  const { data } = await client.query({
    query: gql`
      query GetCategories($page: Int, $limit: Int) {
        getCategories(page: $page, limit: $limit)
      }
    `,
    variables: { page, limit },
    fetchPolicy: 'network-only',
  });
  return data.getCategories;
}