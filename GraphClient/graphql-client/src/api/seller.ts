import { gql } from '@apollo/client';
import { client } from './client';
import type { SellerFull } from '../types';

export async function getSellers(page = 1, limit = 10): Promise<SellerFull[]> {
  const { data } = await client.query({
    query: gql`
      query GetSellers($page: Int, $limit: Int) {
        getSellers(page: $page, limit: $limit) {
          data {
            id storeName email phone rating createdAt
            address { street city country zipCode }
          }
        }
      }
    `,
    variables: { page : page -1, limit },
    fetchPolicy: 'network-only',
  });
  return data.getSellers.data;
}

export async function getSellerById(id: string): Promise<SellerFull | null> {
  const { data } = await client.query({
    query: gql`
      query GetSellerById($id: ID!) {
        getSellerById(id: $id) {
          id storeName email phone rating createdAt
          address { street city country zipCode }
        }
      }
    `,
    variables: { id },
    fetchPolicy: 'network-only',
  });
  return data.getSellerById ?? null;
}

export async function createSeller(input: {
  storeName: string; email: string; phone: string;
  address: { street: string; city: string; country: string; zipCode: string };
}): Promise<SellerFull | null> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation CreateSeller($input: SellerInput!) {
        createSeller(input: $input) {
          id storeName email phone rating createdAt
          address { street city country zipCode }
        }
      }
    `,
    variables: { input },
  });
  return data.createSeller ?? null;
}

export async function updateSeller(id: string, input: {
  storeName?: string; phone?: string; rating?: number;
  address?: { street: string; city: string; country: string; zipCode: string };
}): Promise<SellerFull | null> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation UpdateSeller($id: ID!, $input: UpdateSellerInput!) {
        updateSeller(id: $id, input: $input) {
          id storeName email phone rating createdAt
          address { street city country zipCode }
        }
      }
    `,
    variables: { id, input },
  });
  return data.updateSeller ?? null;
}

export async function deleteSeller(id: string): Promise<boolean> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation DeleteSeller($id: ID!) {
        deleteSeller(id: $id)
      }
    `,
    variables: { id },
  });
  return data.deleteSeller;
}