package com.smartpitch.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartpitch.demo.model.ChatMessage;
import com.smartpitch.demo.repository.ChatRepository;

@Service
public class ChatService {

    @Autowired
    private ChatRepository chatRepository;

    // SAVE CHAT
    public ChatMessage saveChat(ChatMessage message) {

        return chatRepository.save(message);
    }

    // GET ALL CHATS
    public List<ChatMessage> getAllChats() {

        return chatRepository.findAll();
    }
}