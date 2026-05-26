package com.smartpitch.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.smartpitch.demo.model.ChatMessage;

public interface ChatRepository extends JpaRepository<ChatMessage, Long> {

}