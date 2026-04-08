package com.lab.GraphQL.model;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class ListOrder {
    private List<Order> data;
    private long total;
    private int page;
    private int limit;
}
