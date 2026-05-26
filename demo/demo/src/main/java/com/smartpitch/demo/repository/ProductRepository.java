package com.smartpitch.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartpitch.demo.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

}