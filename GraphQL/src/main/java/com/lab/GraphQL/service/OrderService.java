package com.lab.GraphQL.service;

import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.lab.GraphQL.Exception.BODY_NOT_VALID;
import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.model.Order;
import com.lab.GraphQL.model.OrderStatus;
import com.lab.GraphQL.model.Seller;
import com.lab.GraphQL.repo.OrderRepo;

@Service
public class OrderService {

    private final OrderRepo orderRepo;

    public OrderService(OrderRepo orderRepo) {
        this.orderRepo = orderRepo;
    }

    public List<Order> getOrders(int page, int limit) {
        if (page < 0 || limit <= 0)
            throw new PARAMS_NOT_VALID();
        return orderRepo.findAll(PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt"))).getContent();
    }

    public List<Order> getOrdersByCustomer(String customerName) {
        if (customerName == null || customerName.trim().isEmpty())
            throw new PARAMS_NOT_VALID();
        return orderRepo.findByCustomerName(customerName);
    }

    public List<Order> getOrdersByProduct(String productId) {
        if (productId == null || productId.trim().isEmpty())
            throw new PARAMS_NOT_VALID();
        return orderRepo.findByProductIdsContaining(productId);
    }

    public Order createOrder(Order order) {
        return orderRepo.save(order);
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
