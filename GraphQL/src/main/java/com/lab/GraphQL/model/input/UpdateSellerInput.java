package com.lab.GraphQL.model.input;

import lombok.Data;

@Data
public class UpdateSellerInput {
    private String storeName;
    private String phone;
    private AddressInput address;
    private Double rating;
}