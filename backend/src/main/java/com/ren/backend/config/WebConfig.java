package com.ren.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Additional web configuration.
 * CORS is handled in SecurityConfig.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {
}
