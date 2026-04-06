package com.lab.GraphQL.repo;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.lab.GraphQL.model.Seller;

public interface SellerRepo extends MongoRepository<Seller, String> {

}
