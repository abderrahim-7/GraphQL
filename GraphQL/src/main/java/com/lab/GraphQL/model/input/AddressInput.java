package com.lab.GraphQL.model.input;

import lombok.Data;

@Data
public class AddressInput {
    private String street;
    private String city;
    private String country;
    private String zipCode;
}