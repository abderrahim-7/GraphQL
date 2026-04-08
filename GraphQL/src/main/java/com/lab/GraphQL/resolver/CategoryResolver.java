package com.lab.GraphQL.resolver;

import java.util.List;

import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import com.lab.GraphQL.service.CategoryService;

@Controller
public class CategoryResolver {

    private final CategoryService categoryService;

    public CategoryResolver(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @QueryMapping
    public List<String> getCategories() {
        return categoryService.getCategories();
    }

}
