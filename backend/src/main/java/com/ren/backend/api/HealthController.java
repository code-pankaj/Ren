package com.ren.backend.api;

import java.util.LinkedHashMap;
import java.util.Map;

import org.bson.Document;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mongodb.client.MongoClient;

@RestController
public class HealthController {
  private final MongoClient mongoClient;
  private final String mongoDatabase;

  public HealthController(
    ObjectProvider<MongoClient> mongoClientProvider,
    @Value("${spring.data.mongodb.database:}") String mongoDatabase
  ) {
    this.mongoClient = mongoClientProvider.getIfAvailable();
    this.mongoDatabase = mongoDatabase;
  }

  @GetMapping("/api/health")
  public Map<String, Object> health() {
    Map<String, Object> body = new LinkedHashMap<>();
    body.put("status", "UP");
    body.put("service", "ren-backend");
    body.put("mongo", mongoStatus());
    return body;
  }

  private Map<String, String> mongoStatus() {
    if (mongoClient == null || mongoDatabase == null || mongoDatabase.isBlank()) {
      return Map.of("status", "NOT_CONFIGURED");
    }

    try {
      mongoClient.getDatabase(mongoDatabase).runCommand(new Document("ping", 1));
      return Map.of("status", "UP");
    } catch (Exception ex) {
      return Map.of("status", "DOWN", "error", ex.getClass().getSimpleName());
    }
  }
}
