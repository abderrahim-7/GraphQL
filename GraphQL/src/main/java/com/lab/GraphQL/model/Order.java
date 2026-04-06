package com.lab.GraphQL.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Order {
    @Id
    private String id;

    private String customerName;
    private List<String> productIds;
    private double totalAmount;
    private OrderStatus status;
    private LocalDateTime createdAt;
}
