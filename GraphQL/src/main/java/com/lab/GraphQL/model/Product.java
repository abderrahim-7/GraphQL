package com.lab.GraphQL.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Product {

    @Id
    private String id;

    private String name;
    private double price;
    private String description;
    private int stock;
    private String currency;
    private List<String> images;
    private String thumbnail;
    private String category;
    private String sellerId;
    private LocalDateTime createdAt;

}
