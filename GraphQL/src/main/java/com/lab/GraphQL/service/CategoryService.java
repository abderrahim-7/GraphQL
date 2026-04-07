package com.lab.GraphQL.service;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class CategoryService {

    private List<String> categories = List.of(
            "Electronics", "Computers & Accessories", "Smartphones & Tablets",
            "Home & Kitchen", "Furniture", "Clothing", "Shoes", "Beauty & Personal Care",
            "Health & Wellness", "Sports & Outdoors", "Automotive", "Books", "Toys & Games",
            "Baby Products", "Groceries", "Pet Supplies", "Jewelry & Watches", "Office Supplies",
            "Garden & Outdoor", "Tools & Home Improvement");

    public List<String> getCategories() {
        return categories;
    }
}
