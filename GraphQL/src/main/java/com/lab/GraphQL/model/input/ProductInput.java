package com.lab.GraphQL.model.input;

import java.util.List;

import lombok.Data;

@Data
public class ProductInput {
    private String name;
    private Double price;
    private String thumbnail;
    private String description;
    private String currency;
    private Integer stock;
    private List<String> images;
    private String category;
    private String sellerId;
}