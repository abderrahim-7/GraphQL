package com.lab.GraphQL.service;

import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.lab.GraphQL.Exception.BODY_NOT_VALID;
import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.model.Address;
import com.lab.GraphQL.model.Product;
import com.lab.GraphQL.model.Seller;
import com.lab.GraphQL.repo.SellerRepo;

@Service
public class SellerService {

    private final SellerRepo sellerRepo;

    public SellerService(SellerRepo sellerRepo) {
        this.sellerRepo = sellerRepo;
    }

    public List<Seller> getSellers(int page, int limit) {
        if (page < 0 || limit <= 0)
            throw new PARAMS_NOT_VALID();
        return sellerRepo.findAll(PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt"))).getContent();
    }

    public Seller getSellerById(String id) {
        return sellerRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
    }

    public Seller createSeller(Seller seller) {
        return sellerRepo.save(seller);
    }

    public Seller updateSeller(String id, String storeName, String phone, Address address, Double rating) {
        Seller existingSeller = sellerRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
        if (storeName != null) {
            existingSeller.setStoreName(storeName);
        }
        if (phone != null) {
            existingSeller.setPhone(phone);
        }
        if (address != null) {
            existingSeller.setAddress(address);
        }
        if (rating != null) {
            if (rating < 0 || rating > 5) {
                throw new BODY_NOT_VALID();
            }
            existingSeller.setRating(rating);
        }
        return sellerRepo.save(existingSeller);
    }

    public void deleteSeller(String id) {
        if (sellerRepo.existsById(id)) {
            sellerRepo.deleteById(id);
        } else {
            throw new RESOURCE_NOT_FOUND();
        }
    }
}
