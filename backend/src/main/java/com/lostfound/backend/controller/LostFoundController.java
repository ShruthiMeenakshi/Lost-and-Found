package com.lostfound.backend.controller;

import com.lostfound.backend.model.LostFoundItem;
import com.lostfound.backend.model.LostFoundItemRequest;
import com.lostfound.backend.service.LostFoundService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/lostfound")
public class LostFoundController {

    private final LostFoundService lostFoundService;

    public LostFoundController(LostFoundService lostFoundService) {
        this.lostFoundService = lostFoundService;
    }

    @GetMapping
    public List<LostFoundItem> getAllItems() {
        return lostFoundService.getAllItems();
    }

    @GetMapping("/{id}")
    public LostFoundItem getItemById(@PathVariable Long id) {
        return lostFoundService.getItemById(id);
    }

    @PostMapping
    public ResponseEntity<LostFoundItem> createItem(@Valid @RequestBody LostFoundItemRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(lostFoundService.createItem(request));
    }

    @PutMapping("/{id}")
    public LostFoundItem updateItem(@PathVariable Long id, @Valid @RequestBody LostFoundItemRequest request) {
        return lostFoundService.updateItem(id, request);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> deleteItem(@PathVariable Long id) {
        lostFoundService.deleteItem(id);
        return Map.of("message", "Item deleted successfully");
    }
}
