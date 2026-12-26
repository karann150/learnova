package com.learnova.backend.dto;

import java.time.LocalDateTime;

public record CourseResponse(
    Long id,
    String title,
    String description,
    String category,
    String difficulty,
    LocalDateTime createdAt
) {}
