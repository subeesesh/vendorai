package com.vendorai.app.controllers;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import java.util.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class AppControllers {

    // Mock Database stores
    private static final Map<String, Map<String, Object>> vendors = new HashMap<>();
    private static final List<Map<String, Object>> products = new ArrayList<>();
    private static final List<Map<String, Object>> services = new ArrayList<>();
    private static final List<Map<String, Object>> orders = new ArrayList<>();
    private static final List<Map<String, Object>> bookings = new ArrayList<>();
    private static final List<Map<String, Object>> leads = new ArrayList<>();

    static {
        // Default initial data for testing
        Map<String, Object> v1 = new HashMap<>();
        v1.put("id", "vendor-1");
        v1.put("business_name", "Chennai Fresh Mart");
        v1.put("owner_name", "Arun Murugan");
        v1.put("phone", "9876543210");
        v1.put("email", "arun@freshmart.com");
        v1.put("subscription_plan", "pro");
        v1.put("business_type", "Grocery");
        v1.put("business_hours", "09:00 - 21:00");
        vendors.put("vendor-1", v1);

        Map<String, Object> p1 = new HashMap<>();
        p1.put("id", "prod-1");
        p1.put("vendor_id", "vendor-1");
        p1.put("name", "Ponni Rice (5kg)");
        p1.put("description", "High quality premium steam rice");
        p1.put("price", 340.00);
        p1.put("stock_quantity", 50);
        p1.put("is_available", true);
        products.add(p1);
    }

    // --- Authentication ---
    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String phone = body.get("phone");
        String password = body.get("password");
        
        // Find matching vendor
        for (Map<String, Object> v : vendors.values()) {
            if (phone.equals(v.get("phone"))) {
                Map<String, Object> res = new HashMap<>();
                res.put("token", "jwt-token-stub-" + UUID.randomUUID());
                res.put("vendor_id", v.get("id"));
                res.put("business_name", v.get("business_name"));
                res.put("owner_name", v.get("owner_name"));
                return ResponseEntity.ok(res);
            }
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid phone number or password");
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> body) {
        String phone = (String) body.get("phone");
        for (Map<String, Object> v : vendors.values()) {
            if (phone.equals(v.get("phone"))) {
                return ResponseEntity.badRequest().body("Vendor already registered with this phone number");
            }
        }
        
        String id = "vendor-" + UUID.randomUUID().toString().substring(0, 8);
        body.put("id", id);
        vendors.put(id, body);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    // --- Products ---
    @GetMapping("/products")
    public ResponseEntity<List<Map<String, Object>>> getProducts(@RequestParam String vendor_id) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Map<String, Object> p : products) {
            if (vendor_id.equals(p.get("vendor_id"))) {
                result.add(p);
            }
        }
        return ResponseEntity.ok(result);
    }

    @PostMapping("/products")
    public ResponseEntity<Map<String, Object>> addProduct(@RequestBody Map<String, Object> body) {
        String id = "prod-" + UUID.randomUUID().toString().substring(0, 8);
        body.put("id", id);
        products.add(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    // --- Services ---
    @GetMapping("/services")
    public ResponseEntity<List<Map<String, Object>>> getServices(@RequestParam String vendor_id) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Map<String, Object> s : services) {
            if (vendor_id.equals(s.get("vendor_id"))) {
                result.add(s);
            }
        }
        return ResponseEntity.ok(result);
    }

    @PostMapping("/services")
    public ResponseEntity<Map<String, Object>> addService(@RequestBody Map<String, Object> body) {
        String id = "serv-" + UUID.randomUUID().toString().substring(0, 8);
        body.put("id", id);
        services.add(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    // --- Orders ---
    @GetMapping("/orders")
    public ResponseEntity<List<Map<String, Object>>> getOrders(@RequestParam String vendor_id) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Map<String, Object> o : orders) {
            if (vendor_id.equals(o.get("vendor_id"))) {
                result.add(o);
            }
        }
        return ResponseEntity.ok(result);
    }

    // --- Bookings ---
    @GetMapping("/bookings")
    public ResponseEntity<List<Map<String, Object>>> getBookings(@RequestParam String vendor_id) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (Map<String, Object> b : bookings) {
            if (vendor_id.equals(b.get("vendor_id"))) {
                result.add(b);
            }
        }
        return ResponseEntity.ok(result);
    }

    // --- Analytics ---
    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> getAnalytics(@RequestParam String vendor_id) {
        Map<String, Object> metrics = new HashMap<>();
        metrics.put("total_conversations", 124);
        metrics.put("total_leads", 45);
        metrics.put("lead_conversion_rate", 32.5);
        metrics.put("total_orders", orders.size());
        metrics.put("total_bookings", bookings.size());
        metrics.put("popular_product", "Ponni Rice (5kg)");
        metrics.put("faq_count", 15);
        metrics.put("customer_satisfaction", 94.2);
        return ResponseEntity.ok(metrics);
    }
}
