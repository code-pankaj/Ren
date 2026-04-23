package com.ren.backend.config;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.ren.backend.model.*;
import com.ren.backend.repository.UserRepository;
import com.ren.backend.repository.WorkflowRepository;

@Configuration
public class SeedDataConfig {
    private static final Logger log = LoggerFactory.getLogger(SeedDataConfig.class);

    @Bean
    CommandLineRunner seedData(UserRepository userRepo, WorkflowRepository workflowRepo,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            try {
                // Only seed if empty
                if (userRepo.count() > 0) {
                    log.info("Database already has data, skipping seed.");
                    return;
                }

                log.info("Seeding database with sample data...");

                // Create demo user
                User demoUser = User.builder()
                    .email("demo@ren.dev")
                    .displayName("Demo User")
                    .passwordHash(passwordEncoder.encode("password"))
                    .build();
                demoUser = userRepo.save(demoUser);

                // Sample workflow 1: Simple email logger
                Workflow wf1 = Workflow.builder()
                    .name("Email Logger")
                    .description("Logs when an email is received, then sends a notification")
                    .userId(demoUser.getId())
                    .status(WorkflowStatus.ACTIVE)
                    .nodes(List.of(
                        WorkflowNode.builder()
                            .id("start_1")
                            .type(NodeType.TRIGGER_MANUAL)
                            .label("Manual Trigger")
                            .position(new WorkflowNode.Position(300, 50))
                            .build(),
                        WorkflowNode.builder()
                            .id("action_1")
                            .type(NodeType.ACTION_LOG)
                            .label("Log Event")
                            .position(new WorkflowNode.Position(300, 200))
                            .config(Map.of("message", "Workflow triggered successfully!"))
                            .build(),
                        WorkflowNode.builder()
                            .id("action_2")
                            .type(NodeType.ACTION_EMAIL)
                            .label("Send Alert")
                            .position(new WorkflowNode.Position(300, 350))
                            .config(Map.of("to", "admin@example.com", "subject", "Workflow Complete"))
                            .build()
                    ))
                    .edges(List.of(
                        WorkflowEdge.builder().id("e1").source("start_1").target("action_1").build(),
                        WorkflowEdge.builder().id("e2").source("action_1").target("action_2").build()
                    ))
                    .build();
                workflowRepo.save(wf1);

                // Sample workflow 2: Conditional API check
                Workflow wf2 = Workflow.builder()
                    .name("Weather Check")
                    .description("Fetches weather data and sends alert if temperature is high")
                    .userId(demoUser.getId())
                    .status(WorkflowStatus.DRAFT)
                    .nodes(List.of(
                        WorkflowNode.builder()
                            .id("start_2")
                            .type(NodeType.START)
                            .label("Start")
                            .position(new WorkflowNode.Position(300, 50))
                            .build(),
                        WorkflowNode.builder()
                            .id("api_1")
                            .type(NodeType.ACTION_API)
                            .label("Fetch Weather")
                            .position(new WorkflowNode.Position(300, 180))
                            .config(Map.of("url", "https://api.weather.com/current", "method", "GET"))
                            .build(),
                        WorkflowNode.builder()
                            .id("cond_1")
                            .type(NodeType.CONDITION)
                            .label("Temp > 30?")
                            .position(new WorkflowNode.Position(300, 320))
                            .config(Map.of("field", "temperature", "operator", "greater_than", "value", "30"))
                            .build(),
                        WorkflowNode.builder()
                            .id("email_1")
                            .type(NodeType.ACTION_EMAIL)
                            .label("Send Heat Alert")
                            .position(new WorkflowNode.Position(500, 450))
                            .config(Map.of("to", "user@example.com", "subject", "Heat Warning!"))
                            .build(),
                        WorkflowNode.builder()
                            .id("log_1")
                            .type(NodeType.ACTION_LOG)
                            .label("Log OK")
                            .position(new WorkflowNode.Position(300, 480))
                            .config(Map.of("message", "Temperature is normal"))
                            .build()
                    ))
                    .edges(List.of(
                        WorkflowEdge.builder().id("e3").source("start_2").target("api_1").build(),
                        WorkflowEdge.builder().id("e4").source("api_1").target("cond_1").build(),
                        WorkflowEdge.builder().id("e5").source("cond_1").target("email_1").sourceHandle("true").build(),
                        WorkflowEdge.builder().id("e6").source("cond_1").target("log_1").sourceHandle("false").build()
                    ))
                    .build();
                workflowRepo.save(wf2);

                log.info("Seed data created: 1 user (demo@ren.dev / password), 2 workflows");
            } catch (Exception e) {
                log.warn("Could not seed database (MongoDB may be unavailable): {}", e.getMessage());
            }
        };
    }
}
