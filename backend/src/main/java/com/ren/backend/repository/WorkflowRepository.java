package com.ren.backend.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.ren.backend.model.Workflow;

public interface WorkflowRepository extends MongoRepository<Workflow, String> {
    List<Workflow> findByUserIdOrderByUpdatedAtDesc(String userId);
}
