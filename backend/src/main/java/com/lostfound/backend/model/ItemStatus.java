package com.lostfound.backend.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum ItemStatus {
    PENDING,
    RESOLVED,
    CLAIMED;

    @JsonCreator
    public static ItemStatus fromValue(String value) {
        if (value == null || value.isBlank()) {
            return PENDING;
        }
        return ItemStatus.valueOf(value.trim().toUpperCase());
    }

    @JsonValue
    public String toValue() {
        return name().toLowerCase();
    }
}
