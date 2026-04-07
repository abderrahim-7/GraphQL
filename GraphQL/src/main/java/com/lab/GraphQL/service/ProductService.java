package com.lab.GraphQL.service;

import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.lab.GraphQL.Exception.BODY_NOT_VALID;
import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.model.Product;
import com.lab.GraphQL.repo.ProductRepo;

@Service
public class ProductService {

    private final ProductRepo productRepo;

    public ProductService(ProductRepo productRepo) {
        this.productRepo = productRepo;
    }

    public List<Product> getProducts(int page, int limit) {
        if (page < 0 || limit <= 0)
            throw new PARAMS_NOT_VALID();
        return productRepo.findAll(PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt"))).getContent();
    }

    public Product getProductById(String id) {
        return productRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
    }

    public Product createProduct(Product product) {
        return productRepo.save(product);
    }

    public Product updateProduct(String id, Double price, Integer stock) {
        Product existingProduct = productRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
        if (price != null) {
            if (price <= 0)
                throw new BODY_NOT_VALID();
            existingProduct.setPrice(price);
        }
        if (stock != null) {
            if (stock < 0)
                throw new BODY_NOT_VALID();
            existingProduct.setStock(stock);
        }
        return productRepo.save(existingProduct);
    }

    public void deleteProduct(String id) {
        if (productRepo.existsById(id)) {
            productRepo.deleteById(id);
        } else {
            throw new RESOURCE_NOT_FOUND();
        }
    }
}
