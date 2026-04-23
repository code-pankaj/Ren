package com.ren.backend.api;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.ren.backend.model.Execution;
import com.ren.backend.service.ExecutionService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/workflows/{workflowId}/execute")
@RequiredArgsConstructor
public class ExecutionController {
    private final ExecutionService executionService;

    @PostMapping
    public ResponseEntity<Map<String, String>> execute(@PathVariable String workflowId, Authentication auth) {
        String executionId = executionService.startExecution(workflowId, auth.getName());
        return ResponseEntity.status(HttpStatus.ACCEPTED)
            .body(Map.of("executionId", executionId, "status", "RUNNING"));
    }

    @GetMapping
    public ResponseEntity<List<Execution>> history(@PathVariable String workflowId) {
        return ResponseEntity.ok(executionService.getExecutions(workflowId));
    }
}
