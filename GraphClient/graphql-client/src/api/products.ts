import { gql } from '@apollo/client';
import { client } from './client';
import type { ProductPreview, ProductFull } from '../types';

const PRODUCT_PREVIEW_FIELDS = gql`
  fragment ProductPreviewFields on Product {
    id
    name
    price
    thumbnail
    category
  }
`;

export async function getProducts(page = 1, limit = 10): Promise<ProductPreview[]> {
  const { data } = await client.query({
    query: gql`
      ${PRODUCT_PREVIEW_FIELDS}
      query GetProducts($page: Int, $limit: Int) {
        getProducts(page: $page, limit: $limit) {
          data { ...ProductPreviewFields }
        }
      }
    `,
    variables: { page: page - 1, limit },
    fetchPolicy: 'network-only',
  });
  return data.getProducts.data;
}

export async function getProductById(id: string): Promise<ProductPreview | null> {
  const { data } = await client.query({
    query: gql`
      query GetProductById($id: ID!) {
        getProductById(id: $id) {
          id name price thumbnail category
        }
      }
    `,
    variables: { id },
    fetchPolicy: 'network-only',
  });
  return data.getProductById ?? null;
}

export async function createProduct(input: {
  name: string; price: number; thumbnail: string; description: string;
  currency: string; stock: number; images: string[]; category: string; sellerId: string;
}): Promise<ProductPreview | null> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation CreateProduct($input: ProductInput!) {
        createProduct(input: $input) {
          id name price thumbnail category
        }
      }
    `,
    variables: { input },
  });
  return data.createProduct ?? null;
}

export async function updateProduct(id: string, input: { price?: number; stock?: number }): Promise<ProductPreview | null> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation UpdateProduct($id: ID!, $input: UpdateProductInput!) {
        updateProduct(id: $id, input: $input) {
          id name price thumbnail category
        }
      }
    `,
    variables: { id, input },
  });
  return data.updateProduct ?? null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation DeleteProduct($id: ID!) {
        deleteProduct(id: $id)
      }
    `,
    variables: { id },
  });
  return data.deleteProduct;
}