package com.lab.GraphQL.repo;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

import com.lab.GraphQL.model.Order;

public interface OrderRepo extends MongoRepository<Order, String> {
    public Page<Order> findByCustomerName(String customerName, Pageable pageable);

    public Page<Order> findByProductIdsContaining(String productId, Pageable pageable);
}
