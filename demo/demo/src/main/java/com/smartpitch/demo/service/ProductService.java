package com.smartpitch.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartpitch.demo.model.Product;
import com.smartpitch.demo.repository.ProductRepository;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    // ADD PRODUCT
    public Product addProduct(Product product) {

        return productRepository.save(product);
    }

    // GET PRODUCTS
    public List<Product> getProducts() {

        return productRepository.findAll();
    }

    // DELETE PRODUCT
    public void deleteProduct(Long id) {

        productRepository.deleteById(id);
    }
}