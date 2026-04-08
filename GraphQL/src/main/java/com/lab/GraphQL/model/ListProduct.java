package com.lab.GraphQL.model;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class ListProduct {
    private List<Product> data;
    private int total;
    private int page;
    private int limit;
}
