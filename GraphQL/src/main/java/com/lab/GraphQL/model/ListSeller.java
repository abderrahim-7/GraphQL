package com.lab.GraphQL.model;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class ListSeller {
    private List<Seller> data;
    private int total;
    private int page;
    private int limit;
}
