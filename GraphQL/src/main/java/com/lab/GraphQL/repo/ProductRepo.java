package com.lab.GraphQL.repo;

import com.lab.GraphQL.model.Product;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProductRepo extends MongoRepository<Product, String> {

}
