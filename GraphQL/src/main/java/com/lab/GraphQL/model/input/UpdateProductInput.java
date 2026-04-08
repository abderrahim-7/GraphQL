package com.lab.GraphQL.model.input;

import lombok.Data;

@Data
public class UpdateProductInput {
    private Double price;
    private Integer stock;
}