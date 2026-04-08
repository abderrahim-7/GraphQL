package com.lab.GraphQL.resolver;

import org.springframework.data.domain.Page;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import com.lab.GraphQL.model.ListSeller;
import com.lab.GraphQL.model.Seller;
import com.lab.GraphQL.model.input.SellerInput;
import com.lab.GraphQL.model.input.UpdateSellerInput;
import com.lab.GraphQL.service.SellerService;

@Controller
public class SellerResolver {

    private final SellerService sellerService;

    public SellerResolver(SellerService sellerService) {
        this.sellerService = sellerService;
    }

    @QueryMapping
    public ListSeller getSellers(@Argument Integer page, @Argument Integer limit) {
        int p = (page != null) ? page : 0;
        int l = (limit != null) ? limit : 10;

        Page<Seller> result = sellerService.getSellers(p, l);

        return new ListSeller(
                result.getContent(),
                (int) result.getTotalElements(),
                p,
                l);
    }

    @QueryMapping
    public Seller getSellerById(@Argument String id) {
        return sellerService.getSellerById(id);
    }

    @MutationMapping
    public Seller createSeller(@Argument SellerInput input) {
        return sellerService.createSeller(input);
    }

    @MutationMapping
    public Seller updateSeller(@Argument String id, @Argument UpdateSellerInput input) {
        return sellerService.updateSeller(
                id,
                input.getStoreName(),
                input.getPhone(),
                input.getAddress(),
                input.getRating());
    }

    @MutationMapping
    public Boolean deleteSeller(@Argument String id) {
        sellerService.deleteSeller(id);
        return true;
    }
}
