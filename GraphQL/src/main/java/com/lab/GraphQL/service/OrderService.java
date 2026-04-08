package com.lab.GraphQL.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.model.ListOrder;
import com.lab.GraphQL.model.Order;
import com.lab.GraphQL.model.OrderStatus;
import com.lab.GraphQL.model.input.CreateOrderInput;
import com.lab.GraphQL.repo.OrderRepo;

@Service
public class OrderService {

    private final OrderRepo orderRepo;
    private final ProductService productService;

    public OrderService(OrderRepo orderRepo, ProductService productService) {
        this.orderRepo = orderRepo;
        this.productService = productService;
    }

    public Page<Order> getOrders(int page, int limit) {
        if (page < 0 || limit <= 0)
            throw new PARAMS_NOT_VALID();
        return orderRepo.findAll(PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt")));
    }

    public ListOrder getOrdersByCustomer(String customerName, int page, int limit) {
        if (customerName == null || customerName.trim().isEmpty())
            throw new PARAMS_NOT_VALID();

        Page<Order> orders = orderRepo.findByCustomerName(customerName,
                PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt")));
        return new ListOrder(orders.getContent(), orders.getTotalElements(), page, limit);
    }

    public ListOrder getOrdersByProduct(String productId, int page, int limit) {
        if (productId == null || productId.trim().isEmpty())
            throw new PARAMS_NOT_VALID();

        productService.getProductById(productId);
        Page<Order> orders = orderRepo.findByProductIdsContaining(productId,
                PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt")));
        return new ListOrder(orders.getContent(), orders.getTotalElements(), page, limit);
    }

    public Order createOrder(CreateOrderInput order) {

        Order newOrder = new Order();

        newOrder.setCustomerName(order.getCustomerName());
        newOrder.setProductIds(order.getProducts());
        newOrder.setTotalAmount(order.getTotalAmount());
        newOrder.setStatus(OrderStatus.PENDING);
        newOrder.setCreatedAt(LocalDateTime.now());

        return orderRepo.save(newOrder);
    }

    public Order updateOrderStatus(String orderId, OrderStatus status) {
        Order existingOrder = orderRepo.findById(orderId).orElseThrow(() -> new RESOURCE_NOT_FOUND());
        existingOrder.setStatus(status);
        return orderRepo.save(existingOrder);
    }

    public void deleteOrder(String id) {
        if (orderRepo.existsById(id)) {
            orderRepo.deleteById(id);
        } else {
            throw new RESOURCE_NOT_FOUND();
        }
    }

}
