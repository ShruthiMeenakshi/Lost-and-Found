package com.lostfound.backend.service;

import com.lostfound.backend.exception.ResourceNotFoundException;
import com.lostfound.backend.model.ItemStatus;
import com.lostfound.backend.model.LostFoundItem;
import com.lostfound.backend.model.LostFoundItemRequest;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class LostFoundService {

    private final AtomicLong idGenerator = new AtomicLong(0);
    private final Map<Long, LostFoundItem> items = new ConcurrentHashMap<>();

    public List<LostFoundItem> getAllItems() {
        List<LostFoundItem> list = new ArrayList<>(items.values());
        list.sort(Comparator.comparing(LostFoundItem::getId).reversed());
        return list;
    }

    public LostFoundItem getItemById(Long id) {
        LostFoundItem item = items.get(id);
        if (item == null) {
            throw new ResourceNotFoundException("Item not found with id: " + id);
        }
        return item;
    }

    public LostFoundItem createItem(LostFoundItemRequest request) {
        Long id = idGenerator.incrementAndGet();

        LostFoundItem item = new LostFoundItem();
        item.setId(id);
        applyRequest(item, request);

        items.put(id, item);
        return item;
    }

    public LostFoundItem updateItem(Long id, LostFoundItemRequest request) {
        LostFoundItem existing = getItemById(id);
        applyRequest(existing, request);
        items.put(id, existing);
        return existing;
    }

    public void deleteItem(Long id) {
        LostFoundItem existing = items.remove(id);
        if (existing == null) {
            throw new ResourceNotFoundException("Item not found with id: " + id);
        }
    }

    private void applyRequest(LostFoundItem item, LostFoundItemRequest request) {
        item.setPersonName(request.getPersonName().trim());
        item.setLostItem(request.getLostItem().trim());
        item.setDescription(request.getDescription());
        item.setLocation(request.getLocation().trim());
        item.setDate(request.getDate());
        item.setStatus(request.getStatus() == null ? ItemStatus.PENDING : request.getStatus());
    }
}
