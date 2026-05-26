package com.smartpitch.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.smartpitch.demo.model.User;
import com.smartpitch.demo.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {

    @Autowired
    private UserService userService;

    // REGISTER USER
    @PostMapping
    public User createUser(@RequestBody User user) {

        return userService.saveUser(user);
    }

    // GET ALL USERS
    @GetMapping
    public List<User> getUsers() {

        return userService.getAllUsers();
    }

    // USER COUNT
    @GetMapping("/count")
    public long getUserCount() {

        return userService.getAllUsers().size();
    }

    // LOGIN USER
    @PostMapping("/login")
    public User loginUser(@RequestBody User loginData) {

        List<User> users = userService.getAllUsers();

        for(User user : users) {

            if(user.getEmail() != null
                &&
               user.getPassword() != null
                &&
               user.getEmail().equals(loginData.getEmail())
                &&
               user.getPassword().equals(loginData.getPassword())) {

                return user;
            }
        }

        return null;
    }
}