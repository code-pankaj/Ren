# Ren – Dynamic Workflow Automation Builder

Ren is a **visual, node-based workflow automation system** that allows users to design and run automated workflows by connecting steps together on a whiteboard-style canvas — similar to tools like n8n or Zapier.

Instead of writing code, users **draw logic visually**, configure each step, and watch the workflow execute in real time with hand-drawn, sketch-like aesthetics.

![Tech Stack](https://img.shields.io/badge/React-TypeScript-blue) ![Backend](https://img.shields.io/badge/Spring_Boot_3-Java_21-green) ![Database](https://img.shields.io/badge/MongoDB-Database-orange)

---

## ✨ Features

### Canvas & Visual Building
- **Drag-and-drop** node creation from a palette
- **Hand-drawn aesthetic** using rough.js for sketchy graphics
- **Multiple node types**: Start, Action (Log/API/Email), Condition (If/Else), Trigger (Manual/Scheduled/Webhook)
- **Zoom & pan** with minimap navigation
- **Snap-to-grid** alignment

### Workflow Management
- Create, save, load, delete, and duplicate workflows
- User-scoped workflows (each user sees only their own)
- Node configuration panel with dynamic forms per node type

### Execution Engine
- **DAG-based execution** – traverses the workflow graph node by node
- **Conditional branching** – If/Else decision nodes with configurable conditions
- **Variable passing** between nodes
- **Live visualization** – nodes glow green (success), red (failure), yellow (running) in real-time via WebSocket

### Authentication
- JWT-based authentication (register + login)
- Spring Security backend protection
- Persistent sessions (token stored in localStorage)

---

## 🏗 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 19 + TypeScript | UI framework |
| Canvas | React Flow | Node-based graph editor |
| Sketch UI | rough.js | Hand-drawn visual aesthetics |
| State | Zustand | Lightweight state management |
| Styling | Tailwind CSS 4 | Utility-first CSS |
| Backend | Spring Boot 3.4 | REST API + execution engine |
| Database | MongoDB | Document store for workflows |
| Auth | JWT (jjwt) | Stateless authentication |
| Real-time | WebSocket (STOMP) | Live execution updates |
| Build | Vite + Maven | Frontend + backend builds |

---

## 📁 Project Structure

```
ren/
├── frontend/                   # React + TypeScript frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── canvas/         # React Flow custom nodes + palette + config
│   │   │   ├── sidebar/        # Workflow list sidebar
│   │   │   └── WorkflowCanvas.tsx
│   │   ├── hooks/              # Custom hooks (WebSocket, etc.)
│   │   ├── lib/                # API layer, env config
│   │   ├── pages/              # Login, Register, Dashboard
│   │   ├── state/              # Zustand stores
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── backend/                    # Spring Boot backend
│   ├── src/main/java/com/ren/backend/
│   │   ├── api/                # REST controllers
│   │   ├── config/             # Security, WebSocket, MongoDB, seed data
│   │   ├── dto/                # Request/Response DTOs
│   │   ├── exception/          # Global exception handling
│   │   ├── model/              # Domain models (Workflow, Node, Edge, User, Execution)
│   │   ├── repository/         # MongoDB repositories
│   │   ├── security/           # JWT provider + auth filter
│   │   └── service/            # Business logic (Auth, Workflow, Execution)
│   └── pom.xml
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Java 21** (JDK)
- **Maven 3.9+**
- **Node.js 20+** (or Bun)
- **MongoDB** (local or Atlas)

### 1. Backend Setup

```bash
cd backend

# Option A: Use environment variables
export MONGODB_URI='mongodb://localhost:27017/ren'
export MONGODB_DATABASE='ren'
export JWT_SECRET='your-secret-key-at-least-256-bits-long-change-in-production'

mvn spring-boot:run

# Option B: Create local config (ignored by git)
# Edit: src/main/resources/application-local.yml
# Then run with:
SPRING_PROFILES_ACTIVE=local mvn spring-boot:run
```

Health check: http://localhost:8080/api/health

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
bun install
# or: npm install

# Start dev server
bun run dev
# or: npm run dev
```

Dev URL: http://localhost:5173

### 3. Demo Account

On first run, the backend seeds a demo account:
- **Email:** `demo@ren.dev`
- **Password:** `password`

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |

### Workflows (🔒 Authenticated)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/workflows` | List user's workflows |
| GET | `/api/workflows/:id` | Get workflow details |
| POST | `/api/workflows` | Create workflow |
| PUT | `/api/workflows/:id` | Update workflow |
| DELETE | `/api/workflows/:id` | Delete workflow |
| POST | `/api/workflows/:id/duplicate` | Duplicate workflow |

### Execution (🔒 Authenticated)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/workflows/:id/execute` | Start execution (202 Accepted) |
| GET | `/api/workflows/:id/execute` | Execution history |

### WebSocket
| Endpoint | Description |
|----------|-------------|
| `/ws` | STOMP endpoint (SockJS) |
| `/topic/execution/{workflowId}` | Subscribe for live node status events |

---

## 🎨 Design Philosophy

The UI follows a **whiteboard/sketchbook aesthetic**:
- **Off-white/cream background** (#fdf6e3) – feels like paper
- **Hand-drawn borders** via rough.js – imperfect, organic shapes
- **Handwritten font** (Caveat) for headings – sketch-like feel
- **Muted pastel colors** – gentle on the eyes
- **Micro-animations** – smooth transitions, pulse on execution, shake on error
- **Node shapes by type** – ellipses for start, rectangles for actions, diamonds for conditions

---

## 🧪 Example Use Case

**Daily Weather Automation:**
1. `Manual Trigger` → starts the workflow
2. `API Call Node` → fetches weather data from API
3. `Condition Node` → if temperature > 30°C
4. `Email Node` (true branch) → sends heat alert
5. `Log Node` (false branch) → logs "temperature normal"

This is built entirely visually using drag-and-drop on the canvas.

---

## 📋 Development Modules (8-Week Plan)

| Week | Module | Status |
|------|--------|--------|
| 1 | Project setup & basic structure | ✅ |
| 2 | Workflow storage system (CRUD) | ✅ |
| 3 | Visual workflow canvas | ✅ |
| 4 | Node configuration panel | ✅ |
| 5 | Workflow execution engine | ✅ |
| 6 | Conditional logic & triggers | ✅ |
| 7 | Triggers & automation | ✅ |
| 8 | Live execution visualization | ✅ |

---

## 🔮 Future Enhancements

- More node types (Slack, SMS, Database query)
- Workflow versioning
- Retry and failure handling
- Collaborative editing (multi-user)
- Microservices-based execution engine
