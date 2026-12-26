package com.learnova.backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = {
    "spring.datasource.url=jdbc:postgresql://localhost:5433/learnova_db",
    "spring.datasource.username=postgres",
    "spring.datasource.password=${DB_PASSWORD}"
})
class BackendApplicationTests {

    @Test
    void contextLoads() {
    }
}
