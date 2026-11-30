package com.bankease.dto;

public record Product(String name, String category, String rate, String risk, String minimum,
                      String tenure, String description) {
}
