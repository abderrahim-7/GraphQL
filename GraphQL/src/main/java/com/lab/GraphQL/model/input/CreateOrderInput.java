package com.lab.GraphQL.model.input;

import java.util.List;

import lombok.Data;

@Data
public class CreateOrderInput {
    private String customerName;
    private List<String> products;
    private Double totalAmount;
    private AddressInput shippingAddress;
}