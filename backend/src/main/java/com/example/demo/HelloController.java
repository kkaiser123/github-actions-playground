package com.example.demo;

import java.util.Map;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
// Origins of the Tauri webview (Windows, macOS/Linux). The browser uses the Vite proxy instead.
@CrossOrigin(origins = {"http://tauri.localhost", "tauri://localhost"})
public class HelloController {

    @GetMapping("/api/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Hello from the Java backend!");
    }
}
