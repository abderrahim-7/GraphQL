package com.lab.GraphQL.resolver;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.graphql.data.method.annotation.SchemaMapping;
import org.springframework.stereotype.Controller;

import com.lab.GraphQL.model.ListOrder;
import com.lab.GraphQL.model.Order;
import com.lab.GraphQL.model.OrderStatus;
import com.lab.GraphQL.model.Product;
import com.lab.GraphQL.model.input.CreateOrderInput;
import com.lab.GraphQL.service.OrderService;
import com.lab.GraphQL.service.ProductService;

@Controller
public class OrderResolver {

    private final OrderService orderService;
    private final ProductService productService;

    public OrderResolver(OrderService orderService, ProductService productService) {
        this.orderService = orderService;
        this.productService = productService;
    }

    @QueryMapping
    public ListOrder getOrders(@Argument Integer page, @Argument Integer limit) {
        int p = (page != null) ? page : 0;
        int l = (limit != null) ? limit : 10;

        Page<Order> result = orderService.getOrders(p, l);

        return new ListOrder(
                result.getContent(),
                result.getTotalElements(),
                p,
                l);
    }

    @QueryMapping
    public ListOrder getOrdersByCustomer(@Argument String customerName, @Argument Integer page,
            @Argument Integer limit) {
        int p = (page != null) ? page : 0;
        int l = (limit != null) ? limit : 10;
        return orderService.getOrdersByCustomer(customerName, p, l);
    }

    @QueryMapping
    public ListOrder getOrdersByProduct(@Argument String productId, @Argument Integer page, @Argument Integer limit) {
        int p = (page != null) ? page : 0;
        int l = (limit != null) ? limit : 10;
        return orderService.getOrdersByProduct(productId, p, l);
    }

    @MutationMapping
    public Order createOrder(@Argument CreateOrderInput input) {
        return orderService.createOrder(input);
    }

    @MutationMapping
    public Order updateOrderStatus(@Argument String id, @Argument OrderStatus status) {
        return orderService.updateOrderStatus(id, status);
    }

    @MutationMapping
    public Boolean deleteOrder(@Argument String id) {
        orderService.deleteOrder(id);
        return true;
    }

    @SchemaMapping(typeName = "Order", field = "products")
    public List<Product> products(Order order) {
        return order.getProductIds()
                .stream()
                .map(id -> productService.getProductById(id))
                .collect(Collectors.toList());
    }

}
