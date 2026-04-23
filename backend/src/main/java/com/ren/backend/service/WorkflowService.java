package com.ren.backend.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.ren.backend.dto.WorkflowRequest;
import com.ren.backend.dto.WorkflowResponse;
import com.ren.backend.exception.AppException;
import com.ren.backend.model.Workflow;
import com.ren.backend.model.WorkflowStatus;
import com.ren.backend.repository.WorkflowRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class WorkflowService {
    private final WorkflowRepository workflowRepo;

    public List<WorkflowResponse> getWorkflowsByUser(String userId) {
        return workflowRepo.findByUserIdOrderByUpdatedAtDesc(userId)
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public WorkflowResponse getWorkflow(String id, String userId) {
        Workflow wf = findOwnedWorkflow(id, userId);
        return toResponse(wf);
    }

    public WorkflowResponse createWorkflow(WorkflowRequest req, String userId) {
        Workflow wf = Workflow.builder()
            .name(req.getName())
            .description(req.getDescription())
            .userId(userId)
            .nodes(req.getNodes() != null ? req.getNodes() : new ArrayList<>())
            .edges(req.getEdges() != null ? req.getEdges() : new ArrayList<>())
            .status(WorkflowStatus.DRAFT)
            .build();

        wf = workflowRepo.save(wf);
        return toResponse(wf);
    }

    public WorkflowResponse updateWorkflow(String id, WorkflowRequest req, String userId) {
        Workflow wf = findOwnedWorkflow(id, userId);

        wf.setName(req.getName());
        wf.setDescription(req.getDescription());
        if (req.getNodes() != null) wf.setNodes(req.getNodes());
        if (req.getEdges() != null) wf.setEdges(req.getEdges());

        wf = workflowRepo.save(wf);
        return toResponse(wf);
    }

    public void deleteWorkflow(String id, String userId) {
        Workflow wf = findOwnedWorkflow(id, userId);
        workflowRepo.delete(wf);
    }

    public WorkflowResponse duplicateWorkflow(String id, String userId) {
        Workflow original = findOwnedWorkflow(id, userId);

        Workflow copy = Workflow.builder()
            .name(original.getName() + " (Copy)")
            .description(original.getDescription())
            .userId(userId)
            .nodes(new ArrayList<>(original.getNodes()))
            .edges(new ArrayList<>(original.getEdges()))
            .status(WorkflowStatus.DRAFT)
            .build();

        copy = workflowRepo.save(copy);
        return toResponse(copy);
    }

    public Workflow findOwnedWorkflow(String id, String userId) {
        Workflow wf = workflowRepo.findById(id)
            .orElseThrow(() -> new AppException("Workflow not found", 404));
        if (!wf.getUserId().equals(userId)) {
            throw new AppException("Access denied", 403);
        }
        return wf;
    }

    private WorkflowResponse toResponse(Workflow wf) {
        return WorkflowResponse.builder()
            .id(wf.getId())
            .name(wf.getName())
            .description(wf.getDescription())
            .userId(wf.getUserId())
            .status(wf.getStatus())
            .nodes(wf.getNodes())
            .edges(wf.getEdges())
            .createdAt(wf.getCreatedAt())
            .updatedAt(wf.getUpdatedAt())
            .build();
    }
}
