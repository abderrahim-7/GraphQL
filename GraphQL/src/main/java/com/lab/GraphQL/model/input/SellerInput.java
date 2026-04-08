package com.lab.GraphQL.model.input;

import lombok.Data;

@Data
public class SellerInput {
    private String storeName;
    private String email;
    private String phone;
    private AddressInput address;
}