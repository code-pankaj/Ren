package com.ren.backend;

import com.ren.backend.dto.RegisterRequest;
import com.ren.backend.dto.WorkflowRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class RenBackendApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void contextLoads() {
    }

    @Test
    void healthEndpointIsPublic() throws Exception {
        mockMvc.perform(get("/api/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("UP"))
            .andExpect(jsonPath("$.service").value("ren-backend"));
    }

    @Test
    void authRegisterAndLogin() throws Exception {
        // Register
        RegisterRequest reg = new RegisterRequest();
        reg.setDisplayName("Test User");
        reg.setEmail("test-" + System.currentTimeMillis() + "@test.com");
        reg.setPassword("testpass123");

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(reg)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").exists())
            .andExpect(jsonPath("$.userId").exists())
            .andExpect(jsonPath("$.displayName").value("Test User"));
    }

    @Test
    void workflowEndpointRequiresAuth() throws Exception {
        mockMvc.perform(get("/api/workflows"))
            .andExpect(status().isForbidden());
    }

    @Test
    void workflowCrudWithAuth() throws Exception {
        // Register to get token
        RegisterRequest reg = new RegisterRequest();
        reg.setDisplayName("WF User");
        reg.setEmail("wf-" + System.currentTimeMillis() + "@test.com");
        reg.setPassword("testpass123");

        String regResponse = mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(reg)))
            .andReturn().getResponse().getContentAsString();

        String token = objectMapper.readTree(regResponse).get("token").asText();

        // Create workflow
        WorkflowRequest wfReq = new WorkflowRequest();
        wfReq.setName("Test Workflow");

        String createResp = mockMvc.perform(post("/api/workflows")
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(wfReq)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.name").value("Test Workflow"))
            .andReturn().getResponse().getContentAsString();

        String wfId = objectMapper.readTree(createResp).get("id").asText();

        // Get workflow
        mockMvc.perform(get("/api/workflows/" + wfId)
                .header("Authorization", "Bearer " + token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Test Workflow"));

        // List workflows
        mockMvc.perform(get("/api/workflows")
                .header("Authorization", "Bearer " + token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].name").value("Test Workflow"));

        // Delete workflow
        mockMvc.perform(delete("/api/workflows/" + wfId)
                .header("Authorization", "Bearer " + token))
            .andExpect(status().isNoContent());
    }

    @Test
    void loginWithInvalidCredentials() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"nope@test.com\",\"password\":\"wrong\"}"))
            .andExpect(status().isUnauthorized());
    }
}
