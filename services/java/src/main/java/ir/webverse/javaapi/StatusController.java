package ir.webverse.javaapi;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StatusController {
    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "ok", "service", "java-api", "message", "Java service is ready");
    }

    @GetMapping("/about")
    public Map<String, Object> about() {
        return Map.of("language", "Java", "role", "نمونه سرویس مستقل بک‌اند", "apiVersion", "1.0");
    }
}
