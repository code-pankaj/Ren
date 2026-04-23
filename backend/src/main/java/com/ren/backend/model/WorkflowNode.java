package com.ren.backend.model;

import java.util.HashMap;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents a single node within a workflow graph.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkflowNode {
    private String id;
    private NodeType type;
    private String label;

    /** Position on the canvas */
    private Position position;

    /** Node-specific configuration (URL, condition, message, etc.) */
    @Builder.Default
    private Map<String, Object> config = new HashMap<>();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Position {
        private double x;
        private double y;
    }
}
