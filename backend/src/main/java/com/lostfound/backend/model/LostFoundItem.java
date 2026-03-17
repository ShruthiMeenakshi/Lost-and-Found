package com.lostfound.backend.model;

import java.time.LocalDate;

public class LostFoundItem {
    private Long id;
    private String personName;
    private String lostItem;
    private String description;
    private String location;
    private LocalDate date;
    private ItemStatus status;

    public LostFoundItem() {
    }

    public LostFoundItem(Long id, String personName, String lostItem, String description, String location, LocalDate date, ItemStatus status) {
        this.id = id;
        this.personName = personName;
        this.lostItem = lostItem;
        this.description = description;
        this.location = location;
        this.date = date;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPersonName() {
        return personName;
    }

    public void setPersonName(String personName) {
        this.personName = personName;
    }

    public String getLostItem() {
        return lostItem;
    }

    public void setLostItem(String lostItem) {
        this.lostItem = lostItem;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public ItemStatus getStatus() {
        return status;
    }

    public void setStatus(ItemStatus status) {
        this.status = status;
    }
}
