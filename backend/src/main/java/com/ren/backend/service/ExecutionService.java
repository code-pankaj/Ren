package com.ren.backend.service;

import java.time.Instant;
import java.util.*;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.ren.backend.dto.NodeStatusEvent;
import com.ren.backend.exception.AppException;
import com.ren.backend.model.*;
import com.ren.backend.repository.ExecutionRepository;

import lombok.RequiredArgsConstructor;

/**
 * Workflow Execution Engine.
 * Traverses the workflow DAG, executes each node, publishes real-time WebSocket events.
 */
@Service
@RequiredArgsConstructor
public class ExecutionService {
    private static final Logger log = LoggerFactory.getLogger(ExecutionService.class);

    private final ExecutionRepository executionRepo;
    private final WorkflowService workflowService;
    private final SimpMessagingTemplate messagingTemplate;
    private final EmailService emailService;

    /**
     * Trigger an async workflow execution. Returns execution ID immediately.
     */
    public String startExecution(String workflowId, String userId) {
        Workflow wf = workflowService.findOwnedWorkflow(workflowId, userId);

        Execution exec = Execution.builder()
            .workflowId(workflowId)
            .userId(userId)
            .status(ExecutionStatus.RUNNING)
            .build();
        exec = executionRepo.save(exec);

        // Run execution asynchronously
        executeAsync(exec.getId(), wf);

        return exec.getId();
    }

    @Async
    public void executeAsync(String executionId, Workflow wf) {
        Execution exec = executionRepo.findById(executionId).orElse(null);
        if (exec == null) return;

        try {
            // Build adjacency map
            Map<String, List<WorkflowEdge>> adjacencyMap = new HashMap<>();
            for (WorkflowEdge edge : wf.getEdges()) {
                adjacencyMap.computeIfAbsent(edge.getSource(), k -> new ArrayList<>()).add(edge);
            }

            // Build node lookup
            Map<String, WorkflowNode> nodeMap = new HashMap<>();
            for (WorkflowNode node : wf.getNodes()) {
                nodeMap.put(node.getId(), node);
            }

            // Find start node
            WorkflowNode startNode = wf.getNodes().stream()
                .filter(n -> n.getType() == NodeType.START ||
                             n.getType() == NodeType.TRIGGER_MANUAL)
                .findFirst()
                .orElseThrow(() -> new AppException("No start node found", 400));

            // Execute via BFS / topological traversal
            Map<String, Object> variables = new HashMap<>();
            Queue<String> queue = new LinkedList<>();
            Set<String> visited = new HashSet<>();
            queue.add(startNode.getId());

            boolean allSuccess = true;

            while (!queue.isEmpty()) {
                String nodeId = queue.poll();
                if (visited.contains(nodeId)) continue;
                visited.add(nodeId);

                WorkflowNode node = nodeMap.get(nodeId);
                if (node == null) continue;

                // Publish RUNNING event
                publishEvent(exec.getId(), wf.getId(), nodeId, ExecutionStatus.RUNNING, "Executing...");

                // Simulate execution delay for visual feedback
                Thread.sleep(800);

                NodeExecutionLog nodeLog = NodeExecutionLog.builder()
                    .nodeId(nodeId)
                    .nodeLabel(node.getLabel())
                    .nodeType(node.getType())
                    .startedAt(Instant.now())
                    .build();

                try {
                    Map<String, Object> output = executeNode(node, variables);
                    nodeLog.setStatus(ExecutionStatus.SUCCESS);
                    nodeLog.setMessage("Completed successfully");
                    nodeLog.setOutputData(output);
                    nodeLog.setCompletedAt(Instant.now());

                    publishEvent(exec.getId(), wf.getId(), nodeId, ExecutionStatus.SUCCESS, "Success");

                    // Determine next nodes
                    List<WorkflowEdge> outEdges = adjacencyMap.getOrDefault(nodeId, List.of());

                    if (node.getType() == NodeType.CONDITION) {
                        // Evaluate condition and follow the correct branch
                        boolean condResult = evaluateCondition(node, variables);
                        String handle = condResult ? "true" : "false";

                        for (WorkflowEdge edge : outEdges) {
                            if (handle.equals(edge.getSourceHandle())) {
                                queue.add(edge.getTarget());
                            }
                        }
                    } else {
                        for (WorkflowEdge edge : outEdges) {
                            queue.add(edge.getTarget());
                        }
                    }

                    // Merge output into variables
                    variables.putAll(output);

                } catch (Exception e) {
                    nodeLog.setStatus(ExecutionStatus.FAILED);
                    nodeLog.setMessage(e.getMessage());
                    nodeLog.setCompletedAt(Instant.now());
                    allSuccess = false;

                    publishEvent(exec.getId(), wf.getId(), nodeId, ExecutionStatus.FAILED, e.getMessage());
                    break; // Stop on failure
                }

                exec.getLogs().add(nodeLog);
            }

            exec.setStatus(allSuccess ? ExecutionStatus.SUCCESS : ExecutionStatus.FAILED);
            exec.setCompletedAt(Instant.now());
            executionRepo.save(exec);

        } catch (Exception e) {
            log.error("Execution failed for workflow {}: {}", wf.getId(), e.getMessage(), e);
            exec.setStatus(ExecutionStatus.FAILED);
            exec.setCompletedAt(Instant.now());
            executionRepo.save(exec);
        }
    }

    private Map<String, Object> executeNode(WorkflowNode node, Map<String, Object> variables) {
        Map<String, Object> output = new HashMap<>();

        switch (node.getType()) {
            case START, TRIGGER_MANUAL, TRIGGER_SCHEDULED, TRIGGER_WEBHOOK -> {
                output.put("triggered", true);
                output.put("triggerTime", Instant.now().toString());
            }
            case ACTION_LOG -> {
                String message = (String) node.getConfig().getOrDefault("message", "Log from " + node.getLabel());
                log.info("[Workflow Log] {}: {}", node.getLabel(), message);
                output.put("logged", message);
            }
            case ACTION_API -> {
                String url = (String) node.getConfig().getOrDefault("url", "https://httpbin.org/get");
                String method = (String) node.getConfig().getOrDefault("method", "GET");
                // Simulate API call
                log.info("[API Call] {} {}", method, url);
                output.put("apiResponse", Map.of("status", 200, "url", url, "method", method));
            }
            case ACTION_EMAIL -> {
                String to = (String) node.getConfig().getOrDefault("to", "");
                String subject = (String) node.getConfig().getOrDefault("subject", "Ren Notification");
                String body = (String) node.getConfig().getOrDefault("body", "Sent from Ren Workflow Builder");
                String from = (String) node.getConfig().getOrDefault("from", "");

                if (to.isBlank()) {
                    throw new RuntimeException("Email 'to' address is required");
                }

                log.info("[Email] Sending to {} – Subject: '{}'", to, subject);

                if (from.isBlank()) {
                    emailService.sendEmail(to, subject, body);
                } else {
                    emailService.sendEmail(to, subject, body, from);
                }

                output.put("emailSent", true);
                output.put("recipient", to);
                output.put("subject", subject);
            }
            case CONDITION -> {
                // Condition evaluation happens in the traversal logic
                output.put("evaluated", true);
            }
        }

        return output;
    }

    private boolean evaluateCondition(WorkflowNode node, Map<String, Object> variables) {
        String field = (String) node.getConfig().getOrDefault("field", "");
        String operator = (String) node.getConfig().getOrDefault("operator", "equals");
        Object expectedValue = node.getConfig().getOrDefault("value", "");

        Object actualValue = variables.get(field);
        if (actualValue == null) return false;

        return switch (operator) {
            case "equals" -> actualValue.toString().equals(expectedValue.toString());
            case "not_equals" -> !actualValue.toString().equals(expectedValue.toString());
            case "greater_than" -> {
                try {
                    yield Double.parseDouble(actualValue.toString()) > Double.parseDouble(expectedValue.toString());
                } catch (NumberFormatException e) {
                    yield false;
                }
            }
            case "less_than" -> {
                try {
                    yield Double.parseDouble(actualValue.toString()) < Double.parseDouble(expectedValue.toString());
                } catch (NumberFormatException e) {
                    yield false;
                }
            }
            case "contains" -> actualValue.toString().contains(expectedValue.toString());
            default -> false;
        };
    }

    private void publishEvent(String executionId, String workflowId, String nodeId,
                              ExecutionStatus status, String message) {
        NodeStatusEvent event = NodeStatusEvent.builder()
            .executionId(executionId)
            .workflowId(workflowId)
            .nodeId(nodeId)
            .status(status)
            .message(message)
            .build();

        messagingTemplate.convertAndSend("/topic/execution/" + workflowId, event);
    }

    public List<Execution> getExecutions(String workflowId) {
        return executionRepo.findByWorkflowIdOrderByStartedAtDesc(workflowId);
    }
}
