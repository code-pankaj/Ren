package com.ren.backend.dto;

import java.time.Instant;
import java.util.List;

import com.ren.backend.model.WorkflowEdge;
import com.ren.backend.model.WorkflowNode;
import com.ren.backend.model.WorkflowStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class WorkflowResponse {
    private String id;
    private String name;
    private String description;
    private String userId;
    private WorkflowStatus status;
    private List<WorkflowNode> nodes;
    private List<WorkflowEdge> edges;
    private Instant createdAt;
    private Instant updatedAt;
}
