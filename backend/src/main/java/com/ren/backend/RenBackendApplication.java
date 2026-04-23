package com.ren.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class RenBackendApplication {
  public static void main(String[] args) {
    SpringApplication.run(RenBackendApplication.class, args);
  }
}
