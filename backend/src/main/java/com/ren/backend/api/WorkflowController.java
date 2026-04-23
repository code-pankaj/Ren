package com.ren.backend.api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.ren.backend.dto.WorkflowRequest;
import com.ren.backend.dto.WorkflowResponse;
import com.ren.backend.service.WorkflowService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/workflows")
@RequiredArgsConstructor
public class WorkflowController {
    private final WorkflowService workflowService;

    @GetMapping
    public ResponseEntity<List<WorkflowResponse>> list(Authentication auth) {
        return ResponseEntity.ok(workflowService.getWorkflowsByUser(auth.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkflowResponse> get(@PathVariable String id, Authentication auth) {
        return ResponseEntity.ok(workflowService.getWorkflow(id, auth.getName()));
    }

    @PostMapping
    public ResponseEntity<WorkflowResponse> create(@Valid @RequestBody WorkflowRequest req, Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(workflowService.createWorkflow(req, auth.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<WorkflowResponse> update(@PathVariable String id,
                                                    @Valid @RequestBody WorkflowRequest req,
                                                    Authentication auth) {
        return ResponseEntity.ok(workflowService.updateWorkflow(id, req, auth.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id, Authentication auth) {
        workflowService.deleteWorkflow(id, auth.getName());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/duplicate")
    public ResponseEntity<WorkflowResponse> duplicate(@PathVariable String id, Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(workflowService.duplicateWorkflow(id, auth.getName()));
    }
}
