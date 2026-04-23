package com.ren.backend.dto;

import java.util.List;

import com.ren.backend.model.WorkflowEdge;
import com.ren.backend.model.WorkflowNode;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class WorkflowRequest {
    @NotBlank
    private String name;

    private String description;
    private List<WorkflowNode> nodes;
    private List<WorkflowEdge> edges;
}
