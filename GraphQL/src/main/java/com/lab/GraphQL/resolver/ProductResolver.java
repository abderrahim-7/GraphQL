package com.lab.GraphQL.resolver;

import com.lab.GraphQL.service.SellerService;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.graphql.data.method.annotation.SchemaMapping;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.stereotype.Controller;

import com.lab.GraphQL.model.Product;
import com.lab.GraphQL.model.Seller;
import com.lab.GraphQL.model.ListProduct;
import com.lab.GraphQL.model.input.ProductInput;
import com.lab.GraphQL.model.input.UpdateProductInput;
import com.lab.GraphQL.service.ProductService;

@Controller
public class ProductResolver {

    private final SellerService sellerService;
    private final ProductService productService;

    public ProductResolver(ProductService productService, SellerService sellerService) {
        this.productService = productService;
        this.sellerService = sellerService;
    }

    @QueryMapping
    public ListProduct getProducts(@Argument Integer page, @Argument Integer limit) {
        int p = (page != null) ? page : 0;
        int l = (limit != null) ? limit : 10;

        Page<Product> result = productService.getProducts(p, l);

        return new ListProduct(
                result.getContent(),
                (int) result.getTotalElements(),
                p,
                l);
    }

    @QueryMapping
    public Product getProductById(@Argument String id) {
        return productService.getProductById(id);
    }

    @MutationMapping
    public Product createProduct(@Argument ProductInput input) {
        return productService.createProduct(input);
    }

    @MutationMapping
    public Product updateProduct(@Argument String id, @Argument UpdateProductInput input) {
        return productService.updateProduct(
                id,
                input.getPrice(),
                input.getStock());
    }

    @MutationMapping
    public Boolean deleteProduct(@Argument String id) {
        productService.deleteProduct(id);
        return true;
    }

    @SchemaMapping(typeName = "Product", field = "seller")
    public Seller seller(Product product) {
        return sellerService.getSellerById(product.getSellerId());
    }

}