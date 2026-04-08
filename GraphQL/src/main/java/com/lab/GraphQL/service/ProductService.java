package com.lab.GraphQL.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.lab.GraphQL.Exception.BODY_NOT_VALID;
import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.model.Product;
import com.lab.GraphQL.model.Seller;
import com.lab.GraphQL.model.input.ProductInput;
import com.lab.GraphQL.repo.ProductRepo;
import com.lab.GraphQL.repo.SellerRepo;

@Service
public class ProductService {

    private final ProductRepo productRepo;
    private final SellerRepo sellerRepo;

    public ProductService(ProductRepo productRepo, SellerRepo sellerRepo) {
        this.productRepo = productRepo;
        this.sellerRepo = sellerRepo;
    }

    // service
    public Page<Product> getProducts(int page, int limit) {
        if (page < 0 || limit <= 0)
            throw new PARAMS_NOT_VALID();
        return productRepo.findAll(PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt")));
    }

    public Product getProductById(String id) {
        return productRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
    }

    public Product createProduct(ProductInput input) {

        validateProductInput(input);

        Product product = new Product();

        product.setName(input.getName());
        product.setPrice(input.getPrice());
        product.setThumbnail(input.getThumbnail());
        product.setDescription(input.getDescription());
        product.setCurrency(input.getCurrency());
        product.setStock(input.getStock());
        product.setImages(input.getImages());
        product.setCategory(input.getCategory());
        product.setCreatedAt(LocalDateTime.now());

        if (input.getSellerId() == null) {
            throw new BODY_NOT_VALID();
        }

        Seller seller = sellerRepo.findById(input.getSellerId())
                .orElseThrow(() -> new BODY_NOT_VALID());

        product.setSellerId(seller.getId());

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

    private void validateProductInput(ProductInput input) {

        if (input.getName() == null || input.getName().length() < 3 || input.getName().length() > 100) {
            throw new BODY_NOT_VALID();
        }

        if (input.getPrice() == null || input.getPrice() <= 0) {
            throw new BODY_NOT_VALID();
        }

        if (input.getDescription() == null ||
                input.getDescription().length() < 10 ||
                input.getDescription().length() > 2000) {
            throw new BODY_NOT_VALID();
        }

        if (input.getThumbnail() == null || !input.getThumbnail().startsWith("http")) {
            throw new BODY_NOT_VALID();
        }

        if (input.getCategory() == null) {
            throw new BODY_NOT_VALID();
        }

        if (input.getCurrency() == null || input.getCurrency().length() != 3) {
            throw new BODY_NOT_VALID();
        }
    }
}
