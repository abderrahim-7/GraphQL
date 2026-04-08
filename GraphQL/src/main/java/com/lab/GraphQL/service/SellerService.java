package com.lab.GraphQL.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.lab.GraphQL.Exception.BODY_NOT_VALID;
import com.lab.GraphQL.Exception.PARAMS_NOT_VALID;
import com.lab.GraphQL.Exception.RESOURCE_NOT_FOUND;
import com.lab.GraphQL.model.Address;
import com.lab.GraphQL.model.Seller;
import com.lab.GraphQL.model.input.AddressInput;
import com.lab.GraphQL.model.input.ProductInput;
import com.lab.GraphQL.model.input.SellerInput;
import com.lab.GraphQL.repo.SellerRepo;

@Service
public class SellerService {

    private final SellerRepo sellerRepo;

    public SellerService(SellerRepo sellerRepo) {
        this.sellerRepo = sellerRepo;
    }

    public Page<Seller> getSellers(int page, int limit) {
        if (page < 0 || limit <= 0)
            throw new PARAMS_NOT_VALID();
        return sellerRepo.findAll(PageRequest.of(page, limit, Sort.by(Sort.Direction.DESC, "createdAt")));
    }

    public Seller getSellerById(String id) {
        return sellerRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
    }

    public Seller createSeller(SellerInput seller) {
        validateSellerInput(seller);

        Seller newSeller = new Seller();

        Address address = new Address();
        address.setStreet(seller.getAddress().getStreet());
        address.setCity(seller.getAddress().getCity());
        address.setZipCode(seller.getAddress().getZipCode());
        address.setCountry(seller.getAddress().getCountry());

        newSeller.setStoreName(seller.getStoreName());
        newSeller.setEmail(seller.getEmail());
        newSeller.setPhone(seller.getPhone());
        newSeller.setAddress(address);
        newSeller.setRating(3.0);
        newSeller.setCreatedAt(LocalDateTime.now());

        return sellerRepo.save(newSeller);
    }

    public Seller updateSeller(String id, String storeName, String phone, AddressInput address, Double rating) {
        Seller existingSeller = sellerRepo.findById(id).orElseThrow(() -> new RESOURCE_NOT_FOUND());
        if (storeName != null) {
            existingSeller.setStoreName(storeName);
        }
        if (phone != null) {
            existingSeller.setPhone(phone);
        }
        if (address != null) {
            Address newAddress = new Address();
            newAddress.setStreet(address.getStreet());
            newAddress.setCity(address.getCity());
            newAddress.setZipCode(address.getZipCode());
            newAddress.setCountry(address.getCountry());
            existingSeller.setAddress(newAddress);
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

    private void validateSellerInput(SellerInput input) {

        if (input.getStoreName() == null || input.getStoreName().trim().isEmpty())
            throw new BODY_NOT_VALID();

        if (input.getEmail() == null || !input.getEmail().contains("@"))
            throw new BODY_NOT_VALID();

        if (input.getPhone() == null || input.getPhone().length() < 10 || input.getPhone().length() > 15)
            throw new BODY_NOT_VALID();

        if (input.getAddress() == null || input.getAddress().getStreet() == null || input.getAddress().getCity() == null
                || input.getAddress().getZipCode() == null || input.getAddress().getCountry() == null)
            throw new BODY_NOT_VALID();

    }
}
