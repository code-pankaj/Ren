# Ren – Dynamic Workflow Automation Builder

Ren is a **visual, node-based workflow automation system** that allows users to design and run automated workflows by connecting steps together on a canvas — similar to tools like n8n or Zapier.

Instead of writing code, users **draw logic visually**, configure each step, and watch the workflow execute in real time.

---

## Project Overview

Ren helps users:
- Design workflows visually using nodes and connections
- Configure logic such as conditions and triggers
- Execute workflows step by step
- View live execution status directly on the workflow canvas

This project focuses on **system design**, **graph-based execution**, and **modular development** rather than simple CRUD operations.

---

## Key Concepts

- **Workflow as a Graph (DAG)**  
  Each workflow is treated as a Directed Acyclic Graph:
  - Nodes = workflow steps
  - Edges = execution flow

- **Visual Logic Building**  
  Users build automation by connecting nodes instead of writing code.

- **Execution Engine**  
  The backend reads the workflow graph and executes each step in order.

- **Live Visualization**  
  Nodes change color during execution to show success or failure.

---

## Tech Stack

| Component | Technology | Purpose |
|---------|-----------|---------|
| Frontend | React.js | User interface |
| Visual Engine | React Flow | Node-based canvas |
| State Management | Zustand | Workflow state handling |
| Backend | Spring Boot 3 | Workflow execution engine |
| Database | MongoDB | Stores workflows as JSON |
| Scheduler | Quartz | Time-based triggers |
| Real-Time | WebSocket | Live execution updates |

---

## System Architecture (Simple Flow)

1. User creates a workflow on the frontend canvas
2. Workflow is converted into JSON
3. Backend stores the workflow in MongoDB
4. Execution Engine runs the workflow step by step
5. WebSocket sends live execution updates
6. Frontend highlights nodes in real time

---

## Features

- Drag-and-drop workflow canvas
- Multiple node types (Start, Action, Condition, Trigger)
- Node configuration panel (sidebar)
- Save and load workflows
- Manual, scheduled, and webhook triggers
- Conditional execution paths (If / Else)
- Live execution visualization (Green / Red nodes)

---

## 8-Week Development Plan

| Week | Module |
|----|-------|
| Week 1 | Project setup & basic structure |
| Week 2 | Workflow storage system |
| Week 3 | Visual workflow canvas |
| Week 4 | Node configuration panel |
| Week 5 | Workflow execution engine |
| Week 6 | Conditional logic |
| Week 7 | Triggers & automation |
| Week 8 | Live execution visualization |

---

## Example Use Case

**Daily Weather Automation**
1. Trigger workflow every morning
2. Fetch weather data from API
3. If temperature > 30°C → send email
4. Else → stop execution

This logic is created visually using connected nodes.

---

## Project Goals

- Demonstrate system design skills
- Apply graph traversal concepts
- Build a modular backend architecture
- Create an intuitive visual frontend
- Provide real-time execution feedback

---

## Future Enhancements

- More node types (Slack, SMS, Database)
- Workflow versioning
- Retry and failure handling
- User authentication
- Microservices-based execution engine

---

## Local Development (Module 1)

### Backend (Spring Boot)

Prereqs: Java 21 + Maven.

```bash
cd backend
mvn spring-boot:run
```

To connect to MongoDB Atlas, set environment variables before running:

```bash
export MONGODB_URI='mongodb+srv://<username>:<password>@<cluster-host>/<db>?retryWrites=true&w=majority'
export MONGODB_DATABASE='ren'
```

Alternative (recommended for local dev): put the values in
`backend/src/main/resources/application-local.yml` (ignored by git) and run with the local profile:

```bash
cd backend
SPRING_PROFILES_ACTIVE=local mvn spring-boot:run
```

Health check: http://localhost:8080/api/health

### Frontend (React + Vite + Tailwind)

```bash
cd frontend
bun install
bun run dev
```

Dev URL: http://localhost:5173

The frontend dev server proxies `/api/*` to the backend on `http://localhost:8080`.
