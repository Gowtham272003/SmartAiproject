package com.smartpitch.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.smartpitch.demo.model.ChatMessage;
import com.smartpitch.demo.service.ChatService;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin("*")
public class ChatController {

    @Autowired
    private ChatService chatService;

    // AI CHAT
    @PostMapping
    public ChatMessage chat(
            @RequestBody ChatMessage message
    ) {

        String userMsg =
            message.getUserMessage().toLowerCase();

        String botReply = "";

        // HELLO
        if(userMsg.contains("hello")
                ||
                userMsg.contains("hi")) {

            botReply =
                "Hello! Welcome to SmartPitch AI. How can I assist you today?";
        }

        // SALES
        else if(userMsg.contains("sales")) {

            botReply =
                "SmartPitch AI helps businesses automate sales operations and improve customer engagement.";
        }

        // PRODUCT
        else if(userMsg.contains("product")) {

            botReply =
                "We offer CRM dashboards, AI chatbots, lead management tools, and sales automation systems.";
        }

        // PRICE
        else if(userMsg.contains("price")
                ||
                userMsg.contains("cost")) {

            botReply =
                "Our pricing starts from ₹19,999 and varies depending on the selected AI features.";
        }

        // CRM
        else if(userMsg.contains("crm")) {

            botReply =
                "Our CRM solution helps track leads, manage customers, and analyze business performance.";
        }

        // CHATBOT
        else if(userMsg.contains("chatbot")) {

            botReply =
                "SmartPitch AI chatbot provides intelligent automated support for customer interactions.";
        }

        // DASHBOARD
        else if(userMsg.contains("dashboard")) {

            botReply =
                "Our analytics dashboard provides real-time insights into users, products, and sales.";
        }

        // FEATURES
        else if(userMsg.contains("features")) {

            botReply =
                "Key features include AI chat, product management, analytics dashboard, and CRM tools.";
        }

        // AI
        else if(userMsg.contains("ai")) {

            botReply =
                "SmartPitch AI uses intelligent automation to improve sales productivity and customer experience.";
        }

        // CONTACT
        else if(userMsg.contains("contact")) {

            botReply =
                "You can contact SmartPitch AI support at support@smartpitchai.com";
        }

        // THANKS
        else if(userMsg.contains("thank")) {

            botReply =
                "You're welcome! SmartPitch AI is always ready to assist you.";
        }

        // BYE
        else if(userMsg.contains("bye")) {

            botReply =
                "Thank you for visiting SmartPitch AI. Have a great day!";
        }

        // DEFAULT
        else {

            botReply =
                "Thank you for contacting SmartPitch AI. Please ask about products, CRM, pricing, AI features, or dashboard analytics.";
        }

        message.setBotResponse(botReply);

        return chatService.saveChat(message);
    }

    // GET ALL CHATS
    @GetMapping
    public List<ChatMessage> getAllChats() {

        return chatService.getAllChats();
    }

    // CHAT COUNT
    @GetMapping("/count")
    public long getChatCount() {

        return chatService.getAllChats().size();
    }
}