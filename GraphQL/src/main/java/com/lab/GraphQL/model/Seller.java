package com.lab.GraphQL.model;

import java.time.LocalDateTime;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Seller {

    @Id
    private String id;

    private String storeName;
    private String email;
    private String phone;
    private Address address;
    private double rating;
    private LocalDateTime createdAt;
}
