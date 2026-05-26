package com.smartpitch.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.smartpitch.demo.model.Product;
import com.smartpitch.demo.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")
public class ProductController {

    @Autowired
    private ProductService productService;

    // ADD PRODUCT
    @PostMapping
    public Product addProduct(@RequestBody Product product) {

        return productService.addProduct(product);
    }

    // GET PRODUCTS
    @GetMapping
    public List<Product> getProducts() {

        return productService.getProducts();
    }

    // PRODUCT COUNT
    @GetMapping("/count")
    public long getProductCount() {

        return productService.getProducts().size();
    }

    // DELETE PRODUCT
    @DeleteMapping("/{id}")
    public String deleteProduct(
            @PathVariable Long id
    ) {

        productService.deleteProduct(id);

        return "Product Deleted";
    }
}