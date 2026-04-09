import { gql } from '@apollo/client';
import { client } from './client';
import type { Order } from '../types';

const ORDER_FIELDS = gql`
  fragment OrderFields on Order {
    id customerName totalAmount status createdAt
    products { id name price thumbnail category }
  }
`;

export async function getOrders(page = 1, limit = 10): Promise<Order[]> {
  const { data } = await client.query({
    query: gql`
      ${ORDER_FIELDS}
      query GetOrders($page: Int, $limit: Int) {
        getOrders(page: $page, limit: $limit) {
          data { ...OrderFields }
        }
      }
    `,
    variables: { page: page - 1, limit },
    fetchPolicy: 'network-only',
  });
  return data.getOrders.data;
}

export async function getOrdersByProduct(productId: string, page = 1, limit = 10): Promise<Order[]> {
  const { data } = await client.query({
    query: gql`
      ${ORDER_FIELDS}
      query GetOrdersByProduct($productId: ID!, $page: Int, $limit: Int) {
        getOrdersByProduct(productId: $productId, page: $page, limit: $limit) {
          data { ...OrderFields }
        }
      }
    `,
    variables: { productId, page: page - 1, limit },
    fetchPolicy: 'network-only',
  });
  return data.getOrdersByProduct.data;
}

export async function getOrdersByCustomer(customerName: string, page = 1, limit = 10): Promise<Order[]> {
  const { data } = await client.query({
    query: gql`
      ${ORDER_FIELDS}
      query GetOrdersByCustomer($customerName: String!, $page: Int, $limit: Int) {
        getOrdersByCustomer(customerName: $customerName, page: $page, limit: $limit) {
          data { ...OrderFields }
        }
      }
    `,
    variables: { customerName, page: page - 1, limit },
    fetchPolicy: 'network-only',
  });
  return data.getOrdersByCustomer.data;
}

export async function createOrder(input: {
  customerName: string; products: string[]; totalAmount: number;
  shippingAddress: { street: string; city: string; country: string; zipCode: string };
}): Promise<Order | null> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation CreateOrder($input: CreateOrderInput!) {
        createOrder(input: $input) {
          id customerName totalAmount status createdAt
          products { id name price thumbnail category }
        }
      }
    `,
    variables: { input },
  });
  return data.createOrder ?? null;
}

export async function updateOrderStatus(id: string, status: Order['status']): Promise<Order | null> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation UpdateOrderStatus($id: ID!, $status: OrderStatus!) {
        updateOrderStatus(id: $id, status: $status) {
          id customerName totalAmount status createdAt
          products { id name price thumbnail category }
        }
      }
    `,
    variables: { id, status: status.toUpperCase() },
  });
  return data.updateOrderStatus ?? null;
}

export async function deleteOrder(id: string): Promise<boolean> {
  const { data } = await client.mutate({
    mutation: gql`
      mutation DeleteOrder($id: ID!) {
        deleteOrder(id: $id)
      }
    `,
    variables: { id },
  });
  return data.deleteOrder;
}