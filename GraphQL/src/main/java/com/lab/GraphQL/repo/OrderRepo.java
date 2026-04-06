package com.lab.GraphQL.repo;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.lab.GraphQL.model.Order;

public interface OrderRepo extends MongoRepository<Order, String> {
    public List<Order> findByCustomerName(String customerName);

    public List<Order> findByProductIdsContaining(String productId);
}
