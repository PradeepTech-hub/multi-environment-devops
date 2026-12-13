# Multi-Environment DevOps Deployment: Complete Technical Documentation

**Project repository:** `PradeepTech-hub/multi-environment-devops`  
**Document purpose:** Academic report, presentation, demonstration and viva reference  
**Documentation date:** 13 December 2026

> Status conventions: **Implemented** means present in source and verifiable by file review. **Verified** means a local execution result was observed while preparing this document. **Unverified** means only configuration or intended behavior was found, not execution evidence. No runtime deployment was changed or started while preparing this document.

## Table of Contents

1. [Project Overview](#1-project-overview)  
2. [Existing System and Proposed System](#2-existing-system-and-proposed-system)  
3. [Technology Stack](#3-technology-stack)  
4. [Complete Project Architecture](#4-complete-project-architecture)  
5. [Complete Project Directory Structure](#5-complete-project-directory-structure)  
6. [Application Implementation](#6-application-implementation)  
7. [Docker Implementation](#7-docker-implementation)  
8. [Kubernetes Implementation](#8-kubernetes-implementation)  
9. [Multi-Environment Deployment](#9-multi-environment-deployment)  
10. [Ansible Implementation](#10-ansible-implementation)  
11. [Git, Version Control and CI/CD](#11-git-version-control-and-cicd)  
12. [Complete End-to-End Workflow](#12-complete-end-to-end-workflow)  
13. [Installation and Execution Guide](#13-installation-and-execution-guide)  
14. [Testing and Validation](#14-testing-and-validation)  
15. [Results and Output](#15-results-and-output)  
16. [Security and Reliability](#16-security-and-reliability)  
17. [Advantages, Limitations and Future Scope](#17-advantages-limitations-and-future-scope)  
18. [Real-World Industry Relevance](#18-real-world-industry-relevance)  
19. [Project Demonstration Guide](#19-project-demonstration-guide)  
20. [PowerPoint Presentation Content](#20-powerpoint-presentation-content)  
21. [Viva Questions and Answers](#21-viva-questions-and-answers)  
22. [Important Technical Terms](#22-important-technical-terms)  
23. [Implementation Evidence and Feature Status](#23-implementation-evidence-and-feature-status)  
24. [Conclusion and References](#24-conclusion-and-references)

---

# 1. Project Overview

## 1.1 Exact project title

The repository and application identify the project as **Multi-Environment DevOps Deployment**. The deployed application is the **Employee Management System (EMS)**.

## 1.2 Domain

Software engineering, DevOps, continuous delivery, containerization and environment management.

## 1.3 Abstract

This project demonstrates deployment of a React and Node.js Employee Management System across four Docker Compose environments: development, test, staging and production. MongoDB stores employee data. Jenkins builds versioned backend and frontend images, deploys each environment, runs an API CRUD test, asks for approval before production, saves the old production images and rolls back if production verification fails. GitHub Actions provides a separate pull-request test workflow. Kubernetes and Ansible are not implemented in the repository; they are possible future/academic extensions.

## 1.4 Simple introduction

A company should not test a change directly on real users. Developers need a development copy, testers need a test copy, reviewers need a staging copy and customers use production. This project creates four copies using separate host ports and separate databases. Docker packages the frontend and backend. Docker Compose starts the containers. Jenkins controls the sequence and rollback.

## 1.5 Background

Traditional deployments copy files to servers or run applications with dependencies installed directly on the host. These methods can behave differently between computers because software versions, environment variables or database names differ. Containerization solves much of this by packaging application dependencies. Automation reduces repeated manual commands and records the deployment steps.

## 1.6 Problem statement

How can a web application be deployed repeatedly to development, test, staging and production while controlling versions, separating data and retaining a rollback mechanism?

## 1.7 Motivation

- Reduce configuration differences between environments.
- Provide repeatable builds.
- Automate the promotion sequence.
- Keep test and production databases distinct.
- Detect API failures before production approval.
- Restore the previous production version if deployment verification fails.

## 1.8 Proposed solution

The solution uses a Docker Compose application model and Jenkins pipeline:

1. Build `ems-backend:<BUILD_NUMBER>` and `ems-frontend:<BUILD_NUMBER>`.
2. Deploy to development.
3. Run API CRUD tests.
4. Deploy test and staging.
5. Wait for manual production approval.
6. Save previous production image IDs.
7. Deploy versioned production images.
8. Verify frontend and backend endpoints.
9. Automatically roll back if production verification fails.

## 1.9 Objectives

- Implement a full-stack employee CRUD application.
- Package frontend and backend with Docker.
- Create MongoDB-backed environment configurations.
- Separate environment ports and database names.
- Automate builds and deployments through Jenkins.
- Provide automated pull-request testing through GitHub Actions.
- Implement production approval and rollback.
- Document a reproducible practical demonstration.

## 1.10 Scope

**Included:** React UI, Express API, MongoDB, Docker, Docker Compose, Jenkins, GitHub Actions, environment `.env` files and API tests.  
**Not included:** Kubernetes manifests, Minikube workloads, Helm, Ansible, Terraform, cloud infrastructure, central container registry, monitoring, network policies, RBAC and formal backup automation.

## 1.11 Target users

Developers, test engineers, DevOps learners, system administrators and academic evaluators. The UI is used by an administrator to manage employees.

## 1.12 Real-world applications

Software release pipelines, employee systems, internal applications, staged web releases and local pre-production simulations.

## 1.13 Expected and actual outcomes

**Expected:** automated Docker image builds, four independently accessible environments, API testing and safe production rollback.  
**Actual implementation:** all behaviors listed above are present in Jenkins and Docker Compose source. A live deployment outcome cannot be claimed because no containers or pipeline were executed while documenting the project.

# 2. Existing System and Proposed System

## 2.1 Traditional deployment

A conventional setup may copy application files to a server, install Node.js and MongoDB directly, run processes manually and edit configuration on each server. Scripts may differ by administrator and build commands may not be recorded.

## 2.2 Problems

- Manual commands are easy to execute in the wrong environment.
- Node.js, npm or operating-system libraries may differ.
- Environment variables may be forgotten or copied incorrectly.
- The wrong database may receive test or production data.
- Rolling back requires identifying an old package or image manually.
- Service startup order is often not enforced.
- Manual deployment evidence is difficult to reproduce.

## 2.3 Comparison

| Area | Traditional system | This project |
|---|---|---|
| Build | Ad hoc host build | Dockerfile-based backend/frontend builds |
| Configuration | Server-specific files | Environment `.env` files |
| Database | Often shared or manually created | Separate MongoDB database name per environment |
| Network | Host-specific and manually configured | Docker Compose bridge network |
| Automation | Shell commands or none | Jenkins pipeline |
| Testing | Optional/manual | Jenkins API CRUD test and GitHub pull-request test |
| Promotion | Manual copy | DEV → TEST → STAGING → PRODUCTION stages |
| Approval | Informal | Jenkins `input` step before production |
| Rollback | Manual reconstruction | Tags previous production images and restores them |
| Container lifecycle | Host process or VM | Docker Compose `up`, `force-recreate` |
| Kubernetes | Depends on project | Not implemented |

# 3. Technology Stack

| Technology | Implementation evidence | Purpose |
|---|---|---|
| React 19.3.1 | `frontend/src/App.jsx`, `frontend/package.json` | Browser UI and employee CRUD |
| Vite 8.4.0 / plugin-react | `frontend/vite.config.js`, frontend package | Frontend development server and build tooling |
| React Router DOM 7.18.7 | `frontend/src/main.jsx`, `App.jsx` | Browser routes |
| Node.js 22 / 26 environment | Dockerfiles use `node:22-alpine`; GitHub Actions sets 22 | JavaScript runtime |
| Express 5.3.0 | `backend/server.js` | REST API server |
| MongoDB 8 | Docker Compose and GitHub Actions | Employee persistence |
| MongoDB Node Driver 7.9.1 | `backend/config/db.js` | Database connection |
| Docker | Backend/frontend Dockerfiles | Application/container packaging |
| Docker Compose 2.40.3 available | `docker-compose.yml` | Local multi-service orchestration |
| Jenkins | `Jenkinsfile` | Build, deploy, test, approval and rollback |
| GitHub Actions | `.github/workflows/pr-tests.yml` | Pull-request API testing |
| Git/GitHub | `.git/`, branches and remotes | Source and history |
| YAML | Compose, workflow and Jenkins source | Configuration/syntax |
| Linux/Alpine | Container base images | Container OS environment |
| CORS | `backend/server.js` | Browser/API cross-origin communication |
| dotenv | Backend package and startup | Reads local environment variables |
| Node test runner | `tests/api.test.js` | Built-in API integration tests |

Docker and Docker Compose communicate with all environments; Jenkins invokes Docker Compose; GitHub Actions does not deploy. Kubernetes and Ansible names appear as future scope, but no project files or automation implement them.

# 4. Complete Project Architecture

## 4.1 Overall architecture

```mermaid
flowchart LR
  Developer[Developer] --> Git[Git/GitHub]
  Git --> Jenkins[Jenkins Pipeline]
  Git --> GHA[GitHub Actions PR Tests]
  Jenkins -->|docker build| BackendImage[ems-backend:BUILD_NUMBER]
  Jenkins -->|docker build| FrontendImage[ems-frontend:BUILD_NUMBER]
  BackendImage --> Compose[Docker Compose]
  FrontendImage --> Compose
  Compose --> Dev[Development]
  Compose --> Test[Test]
  Compose --> Stage[Staging]
  Compose --> Prod[Production]
  Dev --> DevDB[(MongoDB dev database)]
  Test --> TestDB[(MongoDB test database)]
  Stage --> StageDB[(MongoDB staging database)]
  Prod --> ProdDB[(MongoDB production database)]
  GHA -->|API test| API[Express API]
```

**Simple explanation:** Git stores the source. Jenkins builds images and chooses an environment. Docker Compose starts the frontend, backend and MongoDB containers. Every environment has separate host ports and a separate database name.

**Technical explanation:** Jenkins passes the build-number image names to Docker Compose. Each Compose project name gives each environment separate containers, networks and named volumes. The browser calls the backend URL selected by `VITE_API_URL`.

## 4.2 Deployment workflow

```mermaid
flowchart TD
  A[Source change committed] --> B[Jenkins build]
  B --> C[Build backend and frontend images]
  C --> D[Deploy DEV]
  D --> E[Verify DEV frontend/backend]
  E --> F[Run API CRUD test]
  F --> G[Deploy TEST]
  G --> H[Deploy STAGING]
  H --> I[Wait for production approval]
  I --> J[Save current production image IDs]
  J --> K[Deploy production build]
  K --> L{Endpoints verify?}
  L -->|Yes| M[Production successful]
  L -->|No| N[Tag and restore previous images]
  N --> O[Verify rollback]
```

The Jenkins pipeline is sequential. An API test failure stops the Jenkins pipeline before TEST and STAGING deployments because the test stage has no explicit `continue` or `catchError`.

## 4.3 Multi-environment architecture

```mermaid
flowchart LR
  subgraph DEV
    DF[5173] <--> DB[5000]
    DB <--> DM[(employeeDB_dev :27018)]
  end
  subgraph TEST
    TF[5174] <--> TB[5001]
    TB <--> TM[(employeeDB_test :27019)]
  end
  subgraph STAGING
    SF[5175] <--> SB[5002]
    SB <--> SM[(employeeDB_staging :27020)]
  end
  subgraph PROD
    PF[5176] <--> PB[5003]
    PB <--> PM[(employeeDB_production :27021)]
  end
```

The diagram shows host ports. Inside containers, frontend uses 5173 and backend uses 5000. MongoDB uses container port 27017; host ports differ.

## 4.4 Docker image lifecycle

```mermaid
sequenceDiagram
  participant J as Jenkins
  participant D as Docker Engine
  participant C as Docker Compose
  participant E as Environment
  J->>D: docker build backend
  J->>D: docker build frontend
  D-->>J: ems-backend:BUILD_NUMBER
  D-->>J: ems-frontend:BUILD_NUMBER
  J->>C: up -d with environment env-file
  C->>D: start mongodb/backend/frontend
  D->>E: containers reachable on host ports
```

## 4.5 Application request flow

```mermaid
sequenceDiagram
  participant U as User
  participant F as React Frontend
  participant B as Express Backend
  participant M as MongoDB
  U->>F: Open employee page
  F->>B: GET /api/employees
  B->>M: find employees
  M-->>B: employee documents
  B-->>F: JSON array
  F-->>U: Dashboard/table
  U->>F: Add/update/delete
  F->>B: POST/PUT/DELETE
  B->>M: insert/update/delete
  M-->>B: operation result
  B-->>F: HTTP status and JSON
```

## 4.6 Data and control flow

The **control flow** is Jenkins stages and Docker Compose lifecycle commands. The **data flow** is browser → Express → MongoDB and then a JSON response back to React. Environment configuration controls ports and database names.

# 5. Complete Project Directory Structure

```text
multi-environment-devops/
├── .github/workflows/pr-tests.yml
├── backend/
│   ├── config/db.js
│   ├── .dockerignore
│   ├── .gitignore
│   ├── .env                  # local-only; not tracked
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── environments/
│   ├── dev/dev.env
│   ├── test/test.env
│   ├── staging/staging.env
│   └── production/production.env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .gitignore
│   ├── Dockerfile
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
├── tests/api.test.js
├── .gitignore
├── docker-compose.yml
├── Jenkinsfile
├── package.json
├── package-lock.json
└── README.md
```

| Path | Purpose | Relationship |
|---|---|---|
| `backend/server.js` | Express API and startup | Calls `connectDB()`, exposes CRUD routes |
| `backend/config/db.js` | MongoDB connection | Used by every employee route |
| `backend/Dockerfile` | Backend image instructions | Builds image passed to Compose |
| `frontend/src/App.jsx` | Main UI, routes and CRUD calls | Uses `VITE_API_URL` |
| `frontend/Dockerfile` | Frontend dev-server image | Runs Vite on port 5173 |
| `docker-compose.yml` | MongoDB/backend/frontend services | Used by Jenkins and manual Compose |
| `environments/*.env` | Environment ports/database names/images | Supplied with `--env-file` |
| `Jenkinsfile` | Deployment pipeline | Builds images and calls Compose |
| `.github/workflows/pr-tests.yml` | Pull-request CI test | Starts MongoDB and Node backend |
| `tests/api.test.js` | Employee CRUD integration test | Called by Jenkins/GitHub Actions |

# 6. Application Implementation

## 6.1 Purpose

The EMS manages employee name, email, department, role and status.

## 6.2 Frontend

React renders dashboard, employee directory, departments and settings pages using React Router:

- `/`: workforce summary.
- `/employees`: search, add, edit and delete.
- `/departments`: employee count per department.
- `/settings`: administrator profile and UI preferences.

The profile and theme are client-side state; they are not persisted to MongoDB. Employee data is loaded from `VITE_API_URL`, defaulting to `http://localhost:5000/api/employees`.

## 6.3 Backend API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Health/root status text |
| GET | `/api/employees` | Fetch all employees |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update fields and name |
| DELETE | `/api/employees/:id` | Delete employee |

POST validates all required fields: first name, last name, email, department, role and status. PUT validates MongoDB `ObjectId`, existence and at least one supplied update. DELETE verifies the deleted count.

## 6.4 Database

`MongoClient` connects using `MONGO_URI`. The database is `MONGO_DB_NAME` or `employeeDB` if not supplied. Docker Compose sets `MONGO_URI=mongodb://mongodb:27017` and a separate database name.

## 6.5 Startup

`server.js` loads middleware, registers routes and calls `connectDB()`. The Express listener starts only after MongoDB connects. A startup failure is logged and `process.exit(1)` is called.

## 6.6 Environment behavior

Only environment names, ports and database names change. The application source remains the same; Jenkins selects a build-number image and environment `.env` file.

# 7. Docker Implementation

## 7.1 Backend Dockerfile

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

- `FROM`: lightweight Alpine Node 22 runtime.
- `WORKDIR`: creates `/app`.
- `COPY package*.json`: allows dependency cache reuse.
- `RUN npm install --omit=dev`: production dependencies only.
- `COPY . .`: adds source and Docker ignore exclusions.
- `EXPOSE`: documents backend port 5000.
- `CMD`: starts Express.

## 7.2 Frontend Dockerfile

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
```

This is a development server container, not a separate Nginx production image. Vite listens on all interfaces so host port mapping reaches it.

## 7.3 Docker Compose

- MongoDB image: `mongo:8`
- MongoDB host volume: `mongodb_data:/data/db`
- Compose network: `ems-network`
- Backend port: `${BACKEND_PORT}:5000`
- Frontend port: `${FRONTEND_PORT}:5173`
- MongoDB port: `${MONGO_PORT}:27017`
- Backend waits on MongoDB health because `depends_on.condition: service_healthy`.
- Frontend depends on backend, although Compose `depends_on` only controls startup order.

Jenkins overrides image names using environment variables. No container registry push is configured.

## 7.4 Docker commands

```bash
docker build -t ems-backend:latest ./backend
docker build -t ems-frontend:latest ./frontend
docker compose --env-file environments/dev/dev.env up -d
docker compose -p ems-test --env-file environments/test/test.env up -d
docker compose ps
docker compose logs backend
```

# 8. Kubernetes Implementation

**Status: not implemented.**

No Kubernetes YAML, Deployment, Service, Namespace, ConfigMap, Secret or Ingress files exist in the tracked repository. Although `kubectl` and `minikube` are present on the documentation workstation, that does not prove project deployment. The `node_modules` and `.git` checks also show no Kubernetes directories.

Conceptually, Kubernetes would supply pods, ReplicaSets, services and namespaced isolation, but none are configured here. The implementation uses Docker Compose.

Theoretical Kubernetes concepts should not be presented as project accomplishments:

- Cluster/control plane/workers: not configured.
- Pods: Docker containers exist instead.
- ReplicaSets/deployments: not configured.
- Services: Docker Compose port mappings are used instead.
- Namespaces: absent.
- ConfigMaps/secrets: absent.
- Health probes: Compose MongoDB healthcheck exists, Kubernetes probes do not.
- Scaling, self-healing and rolling updates: Kubernetes capabilities, not current project features.
- Rollback: Jenkins/Docker image rollback is implemented; Kubernetes rollout rollback is not.

# 9. Multi-Environment Deployment

| Item | Development | Test | Staging | Production |
|---|---|---|---|---|
| `ENV_NAME` | dev | test | staging | production |
| `NODE_ENV` | development | test | staging | production |
| Frontend host port | 5173 | 5174 | 5175 | 5176 |
| Backend host port | 5000 | 5001 | 5002 | 5003 |
| MongoDB host port | 27018 | 27019 | 27020 | 27021 |
| Database name | employeeDB_dev | employeeDB_test | employeeDB_staging | employeeDB_production |
| Compose project | `multi-environment-devops` | `ems-test` | `ems-staging` | `ems-production` |
| Build/deployment | Jenkins stage | Jenkins stage | Jenkins stage | Jenkins stage |
| Test/verification | curl frontend/backend | API tests already run, curl endpoints | curl endpoints | curl endpoints + approval |
| Failure behavior | pipeline stop on stage failure | stage pipeline failure | stage pipeline failure | rollback previous production images |

## 9.1 Isolation

Environment isolation is based on:

- separate host port mappings;
- separate Compose project names;
- separate MongoDB database names;
- separate named Docker volumes generated by Compose projects;
- separate container and network names.

Because Compose project names are distinct, resources are not intended to share containers or networks. However, this is not Kubernetes namespace security or complete infrastructure isolation. Docker containers share the same Docker host and are not protected by separate operating-system accounts, RBAC or network policies.

## 9.2 Independent version update example

To update only development, build a new backend/frontend image and run:

```bash
BACKEND_IMAGE="ems-backend:2" \
FRONTEND_IMAGE="ems-frontend:2" \
docker compose -p multi-environment-devops \
  --env-file environments/dev/dev.env \
  up -d --force-recreate backend frontend
```

This command affects the development Compose project. Test, staging and production keep their existing configured/previous container images unless their stages are run. This is a manual example; a Jenkins build normally produces build-number tags rather than `2`.

# 10. Ansible Implementation

**Status: not implemented.**

No Ansible inventory, playbook, role, handler or template exists. Ansible is not installed on the examined workstation and no project command invokes it.

Ansible would normally provide agentless configuration automation and could apply variables or Kubernetes manifests. In this project, automation is performed by Jenkins shell steps, Docker builds and Docker Compose. Kubernetes manifests are absent, so Ansible has no Kubernetes deployment target in the repository.

# 11. Git, Version Control and CI/CD

## 11.1 Source control

Git tracks application, Docker, Compose, Jenkins and environment files. Current local branches are `main` and `failure-demo`; remote branches correspond to both names. The history includes Docker rollback, Jenkins trigger testing and automated tests.

The existing `backend/server.js` has an uncommitted local modification that enables `startServer()` and active startup error handling. The committed `e8c43c1` also establishes the pull-request workflow.

## 11.2 Jenkins CI/CD

The Jenkins pipeline implements both continuous delivery orchestration and Docker Compose deployment:

1. Build Docker images.
2. Deploy development.
3. Run API tests.
4. Deploy test.
5. Deploy staging.
6. Ask for human approval.
7. Deploy production.
8. Verify or rollback.

`disableConcurrentBuilds()` prevents overlapping builds. Build tags use `${BUILD_NUMBER}`.

## 11.3 GitHub Actions

The workflow runs only on pull requests targeting `main`. It starts MongoDB 8, installs backend dependencies, starts the Express server and runs `node --test tests/api.test.js`. It is CI testing, not a deployment pipeline.

## 11.4 Image management

Jenkins creates unpushed local tags `ems-backend:<BUILD_NUMBER>` and `ems-frontend:<BUILD_NUMBER>`. Production saves old container image IDs as `ems-backend:rollback-${BUILD_NUMBER}` and `ems-frontend:rollback-${BUILD_NUMBER}`.

## 11.5 Missing CI/CD features

No registry push/pull, GitOps, deployment artifacts, merge-based promotion, environment-specific approval beyond production, GitHub-to-Jenkins deployment integration in repository code or Kubernetes deployment is implemented.

# 12. Complete End-to-End Workflow

1. **Develop:** Edit React or Express source.
2. **Commit:** Push through Git/GitHub.
3. **Trigger Jenkins:** Repository configuration is needed to connect webhook or polling; Jenkins source code itself is not an SCM trigger.
4. **Build backend:** `docker build -t ems-backend:<BUILD_NUMBER> ./backend`.
5. **Build frontend:** `docker build -t ems-frontend:<BUILD_NUMBER> ./frontend`.
6. **Deploy development:** Pass build tags and `environments/dev/dev.env` to Compose.
7. **Verify development:** Jenkins curls backend 5000 and frontend 5173.
8. **Test API:** Node test container executes CRUD operations against localhost:5000.
9. **Deploy test:** Recreate test backend/frontend on ports 5001/5174.
10. **Deploy staging:** Recreate staging services on ports 5002/5175.
11. **Approve production:** Jenkins `input` pauses the pipeline.
12. **Save rollback:** Inspect current production container image IDs and tag them.
13. **Deploy production:** Recreate backend/frontend using build tags and production env file.
14. **Verify:** Curl ports 5003/5176.
15. **Rollback:** If verification fails, deploy rollback tags and verify them.
16. **Access:** Open frontend `http://localhost:<FRONTEND_PORT>` and API `http://localhost:<BACKEND_PORT>/api/employees`.

# 13. Installation and Execution Guide

## 13.1 Prerequisites

- Minimum practical workstation hardware: 4 CPU cores, 8 GB RAM and at least 20 GB free disk. Docker image, MongoDB volume and build-cache requirements may increase usage.
- Linux workstation; Docker Engine and Docker Compose plugin.
- Jenkins with Docker access and curl.
- Node.js 22 for local tools.
- MongoDB client only if direct database inspection is required.
- Git.
- Sufficient disk for MongoDB volumes and images.

Available workstation versions observed: Docker Compose 2.40.3, kubectl 1.35.11, Minikube 1.39.0. Kubernetes/Ansible are not project requirements.

## 13.2 Repository setup

```bash
cd /home/pradeep/multi-environment-devops
git status
git checkout main
```

## 13.3 Local dependencies

```bash
cd backend && npm ci
cd ../frontend && npm ci
```

## 13.4 Build images

```bash
cd /home/pradeep/multi-environment-devops
docker build -t ems-backend:v1 ./backend
docker build -t ems-frontend:v1 ./frontend
```

## 13.5 Run an environment

```bash
BACKEND_IMAGE=ems-backend:v1 FRONTEND_IMAGE=ems-frontend:v1 \
docker compose -p multi-environment-devops --env-file environments/dev/dev.env up -d
```

Expected: Docker creates a MongoDB healthcheck and starts backend/frontend. Development UI is `http://localhost:5173`; backend root is `http://localhost:5000`.

## 13.6 Verification

```bash
docker compose -p multi-environment-devops ps
docker compose -p multi-environment-devops logs backend
curl -fsS http://localhost:5000/
curl -fsS http://localhost:5000/api/employees
curl -I http://localhost:5173/
```

## 13.7 Run tests

```bash
cd /home/pradeep/multi-environment-devops
API_URL=http://localhost:5000 node --test tests/api.test.js
```

The test creates and deletes a temporary employee and expects 200/201 HTTP responses.

## 13.8 Jenkins

Create a Jenkins pipeline job, point it to this repository and configure Jenkinsfile as the pipeline definition. The actual job and webhook are Jenkins configuration outside the repository.

## 13.9 Cleanup

```bash
docker compose -p multi-environment-devops --env-file environments/dev/dev.env down
docker compose -p ems-test --env-file environments/test/test.env down
docker compose -p ems-staging --env-file environments/staging/staging.env down
docker compose -p ems-production --env-file environments/production/production.env down
docker image ls
```

`down` normally removes containers and network; named volumes are retained unless explicitly removed. Do not remove resources during a live academic demonstration unless cleanup is intended.

# 14. Testing and Validation

| Test ID | Objective | Procedure | Expected | Status |
|---|---|---|---|---|
| T01 | Backend starts after MongoDB | Start Compose and inspect logs | MongoDB connects; server listens | Unverified |
| T02 | Frontend loads | Open frontend port | Dashboard renders | Unverified |
| T03 | GET employees | Curl `/api/employees` | HTTP 200 and JSON array | Unverified live |
| T04 | POST employee | Run API test | HTTP 201 and generated `_id` | Test is implemented; live result unverified |
| T05 | PUT employee | Run API test | HTTP 200 and changed role | Implemented; unverified live |
| T06 | DELETE employee | Run API test | HTTP 200 | Implemented; unverified live |
| T07 | Environment isolation | Compare ports/databases | Four database names and project names | Configuration verified by file review |
| T08 | Jenkins production approval | Run pipeline | Input pauses before production | Source verified; Jenkins execution unverified |
| T09 | Production rollback | Force verification failure | Restore rollback image tags | Source verified; live result unverified |
| T10 | GitHub PR CI | Open pull request | Backend tests run in Ubuntu + MongoDB | Configuration verified; run result unverified |

# 15. Results and Output

## 15.1 Implemented

- Full-stack React/Express/MongoDB application.
- Dockerfiles for frontend and backend.
- Docker Compose multi-service setup.
- Four environment configurations.
- Jenkins build/deploy/test/approval/rollback stages.
- GitHub Actions pull-request test workflow.
- API CRUD integration test.

## 15.2 Not measured

No live CPU/memory, response time, deployment duration, success percentage or throughput evidence exists. Those values must not be invented.

## 15.3 Screenshots for report

Capture: React dashboard, employee CRUD modal, Docker `ps`, Docker Compose logs, environment `.env` files, Jenkins stages, Jenkins approval, API test console, GitHub Actions success/failure and production rollback log.

# 16. Security and Reliability

## 16.1 Implemented

- Development/test/staging/production resource separation through ports and Compose project names.
- Separate MongoDB database names.
- Jenkins production approval.
- MongoDB Compose healthcheck.
- Backend startup waits for MongoDB.
- Docker image tags and rollback tags.
- API input validation.
- CORS middleware.
- `.env` and dependency directories excluded by `.gitignore`.

## 16.2 Not implemented

- Kubernetes secrets/RBAC/network policies.
- Docker secrets or registry authentication.
- TLS/HTTPS.
- Authentication and authorization for EMS users.
- Network policy isolation.
- Container vulnerability scanning.
- Resource limits.
- Liveness/readiness probes outside Compose.
- Automated database backup and restore.
- Secret vault integration.
- HPA or replicated database.

The `.env` files contain no observed passwords or tokens. The local backend `.env` is ignored and should not be committed.

# 17. Advantages, Limitations and Future Scope

## Advantages

- Repeatable container builds.
- Clear environment configuration.
- Automated sequential Jenkins deployment.
- Independent ports and MongoDB names.
- Automated API testing.
- Human production gate.
- Rollback mechanism.

## Limitations

- Docker Compose remains host-oriented.
- No Kubernetes implementation.
- No Ansible implementation.
- No registry push/pull.
- No full CI/CD merge trigger in this repository.
- Frontend Dockerfile uses Vite development server.
- No authentication.
- No persistent database backup policy.
- No resource limits or monitoring.
- No TLS.
- No network policies.
- Namespace/cluster isolation is absent.

## Future enhancements

Cloud Kubernetes deployment, Helm or Kustomize, Terraform, Ansible, GitOps/Argo CD, Prometheus/Grafana, Trivy/Snyk scanning, blue-green or canary deployment, HPA, RBAC, NetworkPolicies, secrets manager, database backups and an nginx production frontend image.

# 18. Real-World Industry Relevance

Companies use four or more environments to prevent untested changes reaching users. Developers use development, testers use test/staging, operators manage production and automation creates auditable promotion. This project demonstrates the core pattern but is a Docker Compose educational implementation rather than an enterprise Kubernetes platform.

It can be extended into a cloud enterprise system by replacing Compose with Kubernetes, adding registry authentication, Helm/Argo CD promotion, RBAC, monitoring and policy controls.

# 19. Project Demonstration Guide

## D1. Introduction

**Say:** “This project separates application development from environment deployment using Docker images and Jenkins.”  
**Show:** Repository and README.  
**Importance:** Establishes title and motivation.

## D2. Application

**Say:** “React calls Express; Express reads/writes MongoDB.”  
**Show:** `App.jsx`, `server.js`, `db.js`.  
**Command:** `node --test tests/api.test.js` only after the API is running.

## D3. Docker

**Show:** Both Dockerfiles and `docker-compose.yml`.  
**Commands:**

```bash
docker build -t ems-backend:demo ./backend
docker build -t ems-frontend:demo ./frontend
docker compose -p ems-dev --env-file environments/dev/dev.env up -d
docker compose -p ems-dev ps
```

**Expected:** three services are running: MongoDB, backend and frontend.

## D4. Environments

**Show:** all `.env` files and project names in Jenkins. **Say:** “Environment isolation is implemented with ports and database names, not Kubernetes namespaces.”  
**Fallback:** explain the table even if Docker cannot start.

## D5. Jenkins

**Show:** stages and approval. **Say:** “The build number becomes both Docker image tags.”  
**Fallback:** open Jenkinsfile in the editor and explain each stage.

## D6. API test

**Show:** POST/PUT/DELETE test and cleanup. **Expected:** temporary employee created, updated and deleted.

## D7. Production rollback

**Show:** rollback image tags and Compose redeploy block. **Say:** “The pipeline saves previous image IDs before deployment and restores them if endpoint verification fails.” Do not claim success without a recorded run.

## D8. Conclusion

Explain implemented features and explicitly note the absence of Kubernetes/Ansible as scope not hidden implementation.

# 20. PowerPoint Presentation Content

## Slide 1: Title
- Multi-Environment DevOps Deployment
- Employee Management System
- Speaker note: Introduce full-stack application and Docker/Jenkins implementation.

## Slide 2: Abstract
- React + Express + MongoDB
- DEV, TEST, STAGING, PRODUCTION
- Jenkins builds, tests and rollback
- Note: Docker Compose implementation.

## Slide 3: Introduction
- Environment-specific deployment problem
- Containerized application
- Automated release sequence

## Slide 4: Problem Statement
- Manual configuration inconsistency
- Wrong database/ports
- Difficult rollback

## Slide 5: Motivation
- Reproducible deployment
- Faster testing
- Production safety

## Slide 6: Objectives
- CRUD application
- Docker packaging
- Environment separation
- CI and rollback

## Slide 7: Existing System
- Host-based manual deployment
- Shared dependencies and configuration
- Weak auditability

## Slide 8: Proposed System
- Dockerfiles + Compose
- Four environment files
- Jenkins stages

## Slide 9: Technology Stack
- React/Vite
- Node/Express/MongoDB
- Docker/Compose
- Jenkins/GitHub Actions

## Slide 10: Architecture
- Use overall Mermaid diagram.

## Slide 11: Methodology
- Build
- Deploy dev
- Test
- Deploy test/staging
- Approve production
- Rollback

## Slide 12: Docker
- Base image `node:22-alpine`
- Backend port 5000; frontend 5173
- Mongo 8 volume/network

## Slide 13: Kubernetes
- No manifests in current project
- Docker Compose is used
- Kubernetes future scope

## Slide 14: Multi-environment
- Show environment table and ports

## Slide 15: Ansible
- Not implemented
- Jenkins shell/Compose performs automation

## Slide 16: End-to-end workflow
- Use deployment workflow Mermaid

## Slide 17: Testing
- Node CRUD test
- GitHub Actions PR test
- Jenkins health verification

## Slide 18: Results and screenshots
- Show only captured evidence
- State no fabricated metrics

## Slide 19: Advantages and limitations
- Automation, isolation, rollback
- No registry/Kubernetes/TLS/RBAC

## Slide 20: Future scope
- Kubernetes/Helm
- Terraform/Ansible
- Monitoring/security/GitOps

## Slide 21: Conclusion
- Contribution: reproducible Docker/Jenkins release demonstration
- It is not a cloud production platform

## Slide 22: References
- Docker docs
- Kubernetes docs
- Jenkins docs
- Ansible docs
- Official React, Node.js, MongoDB docs

# 21. Viva Questions and Answers

1. **Why this project?** To demonstrate repeatable multi-environment deployment using Docker and Jenkins.  
2. **What is the project domain?** DevOps and full-stack web deployment.  
3. **What is EMS?** Employee Management System.  
4. **Which frontend?** React 19 with Vite.  
5. **Which backend?** Node.js Express REST API.  
6. **Which database?** MongoDB 8.  
7. **What CRUD operations exist?** GET, POST, PUT and DELETE employees.  
8. **How is database connection created?** `MongoClient` in `backend/config/db.js`.  
9. **How many environments?** Development, test, staging and production.  
10. **Why separate environments?** To isolate development, testing and customer-facing releases.  
11. **How are they isolated?** Compose project names, host ports and database names.  
12. **Do namespaces isolate them?** No namespaces exist in this project.  
13. **Is Docker Compose environment isolation complete security isolation?** No. It shares a Docker host and lacks RBAC/network policy controls.  
14. **Can versions differ simultaneously?** Yes, build tags can differ if Compose projects are recreated independently.  
15. **How is a new DEV version deployed?** Recreate backend/frontend with a new image tag and the dev env file.  
16. **How does DEV avoid affecting PROD?** Separate Compose project, ports and database name.  
17. **What happens if production pod fails?** Kubernetes pod logic is not implemented. Docker Compose failure handling is based on deployment commands and Jenkins verification/rollback.  
18. **What happens if Docker Compose container fails?** The pipeline verifies endpoints; production restores previous tags when verification fails.  
19. **What does Docker provide?** Packaging and runtime isolation.  
20. **What does Docker Compose provide?** Multi-container startup, network, volume and env configuration.  
21. **Why Docker and Kubernetes both required?** Docker packages containers; Kubernetes is an orchestrator. In this project Kubernetes is not required because Compose is used.  
22. **Difference between Docker and Kubernetes?** Docker builds/runs containers; Kubernetes manages clusters and workloads, if configured.  
23. **Why Ansible?** It is useful for agentless automation, but it is not used here.  
24. **Difference between Ansible and Kubernetes?** Ansible configures and automates targets; Kubernetes maintains container workloads.  
25. **What is Jenkins role?** Build images, deploy environments, test and rollback.  
26. **What is GitHub Actions role?** Pull-request CI test.  
27. **Difference between Jenkins and GitHub Actions?** Jenkins pipeline is full build/deploy; workflow only tests pull requests.  
28. **What CI/CD is implemented?** Jenkins build/deployment pipeline and GitHub PR CI.  
29. **What is continuous delivery?** The pipeline can deliver through production with approval.  
30. **What is continuous deployment?** It would deploy without manual approval, but this project requires production approval.  
31. **What is Docker image versioning?** Jenkins tags images with `${BUILD_NUMBER}`.  
32. **What is a Docker container?** A running instance of an image.  
33. **What is Docker Compose network?** `ems-network` is a bridge network.  
34. **Which container ports?** Backend 5000, frontend 5173, MongoDB 27017 inside its container.  
35. **Which host ports?** 5000–5003 backend, 5173–5176 frontend, 27018–27021 MongoDB.  
36. **How does frontend reach backend?** Browser uses `VITE_API_URL` set in environment files.  
37. **How does backend reach MongoDB?** Compose DNS name `mongodb` on `MONGO_URI`.  
38. **What is volume used for?** `mongodb_data` persists MongoDB files.  
39. **How does MongoDB healthcheck work?** `mongosh` executes a ping every 10 seconds.  
40. **What is Jenkins rollback?** Previous production image IDs are tagged and restored.  
41. **Does rollback preserve database data?** The same Compose volume is retained; no database schema/record rollback is implemented.  
42. **What happens if API test fails?** Jenkins proceeds according to shell stage failure; next stages should not run without successful test stage.  
43. **How is scaling handled?** Not in project source; Compose has no `deploy.replicas` or HPA.  
44. **What is self-healing here?** Docker/MongoDB restart behavior is not configured explicitly; Kubernetes self-healing is absent.  
45. **Is project production-ready?** No. It lacks TLS, authentication, registry, RBAC, monitoring, backups and infrastructure redundancy.  
46. **What is actual contribution?** A demonstrable Dockerized application, environment configuration, Jenkins automation and rollback pipeline.  
47. **What is missing?** Kubernetes, Ansible, registry, Helm/Terraform, monitoring and security controls.  
48. **How would you secure it?** Add HTTPS, authentication, secrets manager, TLS database credentials, RBAC/network policies and image scanning.  
49. **How would you improve availability?** Kubernetes replicas, load balancing, database replication and HPA.  
50. **How would you verify deployment?** Inspect Compose containers/logs and curl frontend/backend endpoints.  
51. **How is test cleanup done?** API test stores employee ID and deletes it in `finally` after failure or through normal DELETE.  
52. **What is the pull-request workflow trigger?** Pull requests targeting `main`.  
53. **Where is test run in Jenkins?** Docker container `node:22-alpine` with the repository mounted and working directory `/workspace`.  
54. **What is the environment promotion order?** DEV → TEST → STAGING → manual production approval.  
55. **What is the biggest limitation?** No container registry or Kubernetes cluster and incomplete production hardening.

# 22. Important Technical Terms

| Term | Simple explanation | Technical explanation | Project example |
|---|---|---|---|
| Container | Isolated app package | Running filesystem/process package created from image | Backend Express container |
| Docker image | Application package | Immutable image layers and metadata | `ems-backend:<BUILD_NUMBER>` |
| Dockerfile | Image recipe | Instructions to build image | `backend/Dockerfile` |
| Compose | Starts related containers | Declares services, networks and volumes | `docker-compose.yml` |
| Namespace | Separate Kubernetes grouping | API object resource boundary | Not implemented |
| Pod | Kubernetes workload unit | Group of containers | Not implemented |
| Deployment | Kubernetes desired state | Manages ReplicaSets/pod updates | Not implemented |
| Service | Kubernetes network endpoint | Stable selector-based network service | Docker port mappings used instead |
| ConfigMap | Kubernetes config object | External configuration key/value | Not implemented |
| Secret | Kubernetes sensitive config | Encoded Kubernetes secret object | Not implemented |
| Jenkins | Automation server | Executes pipeline stages | `Jenkinsfile` |
| Jenkins stage | Pipeline step group | Declarative pipeline block | Deploy DEV |
| GitHub Actions | GitHub hosted automation | Workflow runner for events | PR API test |
| CI | Test changes continuously | Build/test automation | GitHub Actions/Jenkins test |
| CD | Prepare/deliver releases | Automated promotion and deployment | Jenkins pipeline |
| Image tag | Image version label | Name:tag identifier | `ems-backend:42` |
| Port mapping | Host-to-container routing | `<host>:<container>` | `5001:5000` |
| Healthcheck | Service status check | Periodic command/status probe | MongoDB `mongosh ping` |
| Volume | Persistent storage | Container storage mounted from host/volume | `mongodb_data` |
| Rollback | Return to previous version | Redeploy previous image | Jenkins rollback tags |
| Ansible | Agentless automation | Playbook/SSH-based configuration | Not implemented |
| Kubernetes | Container orchestrator | Cluster control plane and worker management | Not implemented |
| Minikube | Local Kubernetes cluster | Single-node learning cluster | Tool present, cluster not configured |
| Registry | Stores image packages | Central image repository API | Not implemented |
| CORS | Browser cross-origin policy | HTTP middleware response headers | Express `cors()` |
| CRUD | Basic data operations | Create/read/update/delete | Employee API |

# 23. Implementation Evidence and Feature Status

| Feature | Technology | Relevant file | Implementation status | Verification status | Supporting evidence | Limitations |
|---|---|---|---|---|---|---|
| Employee CRUD UI | React/Vite | `frontend/src/App.jsx` | Implemented | Source verified; runtime unverified | Routes/forms/fetch calls | Client profile not persisted |
| REST API | Express | `backend/server.js` | Implemented | Source verified; runtime unverified | GET/POST/PUT/DELETE handlers | No authentication |
| MongoDB persistence | MongoDB/driver | `backend/config/db.js` | Implemented | Source verified | MongoClient and collection operations | No migration/backup |
| Backend image | Docker | `backend/Dockerfile` | Implemented | Source verified | Node 22 Alpine | No registry push |
| Frontend image | Docker/Vite | `frontend/Dockerfile` | Implemented | Source verified | Vite dev server | Not production nginx image |
| Compose app | Docker Compose | `docker-compose.yml` | Implemented | Compose 2.40.3 available | Three services/network/volume | Local Docker host |
| DEV environment | Compose/env | `environments/dev/dev.env` | Implemented | File verified | Port 5173/5000, dev database | Runtime unverified |
| TEST environment | Compose/env | `environments/test/test.env` | Implemented | File verified | Port 5174/5001 | Runtime unverified |
| STAGING environment | Compose/env | `environments/staging/staging.env` | Implemented | File verified | Port 5175/5002 | Runtime unverified |
| Production environment | Compose/env | `environments/production/production.env` | Implemented | File verified | Port 5176/5003 | Runtime unverified |
| Jenkins build | Jenkins/Docker | `Jenkinsfile` | Implemented | Source verified | Build stages | Jenkins server/run unverified |
| DEV deployment | Jenkins/Compose | `Jenkinsfile` | Implemented | Source verified | Compose stage | Runtime unverified |
| Test API stage | Node test runner | `tests/api.test.js` | Implemented | Source verified | CRUD assertions | Live pass/fail unverified |
| TEST deployment | Jenkins/Compose | `Jenkinsfile` | Implemented | Source verified | Compose stage | Runtime unverified |
| STAGING deployment | Jenkins/Compose | `Jenkinsfile` | Implemented | Source verified | Compose stage | Runtime unverified |
| Production approval | Jenkins | `Jenkinsfile` | Implemented | Source verified | `input` step | Jenkins run unverified |
| Production rollback | Jenkins/Docker | `Jenkinsfile` | Implemented | Source verified | Previous image tags | Live rollback unverified |
| PR CI | GitHub Actions | `.github/workflows/pr-tests.yml` | Implemented | Workflow source verified | PR trigger + MongoDB + test | No execution result captured |
| Git history | Git | `.git/` | Implemented | Verified | Branches/commits | No remote fetch performed |
| Kubernetes | Kubernetes | No files | Not implemented | Verified absent | No manifests | `kubectl` availability not project evidence |
| Ansible | Ansible | No files | Not implemented | Verified absent | No playbooks/inventory | Ansible absent from workstation |
| Helm/Terraform | Helm/Terraform | No files | Not implemented | Verified absent | No configuration | Future enhancement |
| Monitoring | Prometheus/Grafana | No files | Not implemented | Verified absent | No config | Future enhancement |
| RBAC/network policy | Kubernetes | No files | Not implemented | Verified absent | No YAML | Future enhancement |

# 24. Conclusion and References

## 24.1 Overall summary

The project implements a Docker-based Employee Management System with four environment configurations and a Jenkins pipeline for build, staged deployment, API verification and production rollback. GitHub Actions separately tests pull requests. The source strongly supports a Docker Compose/CI project; it does not implement Kubernetes or Ansible.

## 24.2 Achievements

- Practical React, Express and MongoDB CRUD application.
- Dockerized frontend/backend.
- Environment separation through Compose projects, ports and database names.
- Automated Jenkins sequence.
- Versioned Docker image deployment.
- Production approval and rollback logic.
- Automated API and pull-request testing.

## 24.3 Technical learning outcomes

The project teaches containerization, Compose networking/storage, REST APIs, MongoDB, CI/CD, environment promotion, build tags, health verification and rollback concepts.

## 24.4 Practical significance

The project demonstrates why release stages and automation are necessary even in a small application. It provides a reproducible foundation that can evolve toward Kubernetes and enterprise CI/CD.

## 24.5 Final conclusion

The project is an implemented Docker Compose and Jenkins demonstration, not a Kubernetes or Ansible production platform. Its strongest verified evidence is source/configuration; live deployment, performance and runtime test success were not executed as part of documentation generation.

## 24.6 References

- Docker Documentation: https://docs.docker.com/
- Docker Compose Specification: https://docs.docker.com/compose/
- Dockerfile Reference: https://docs.docker.com/reference/dockerfile/
- Kubernetes Documentation: https://kubernetes.io/docs/
- Jenkins Documentation: https://www.jenkins.io/doc/
- Jenkins Declarative Pipeline: https://www.jenkins.io/doc/book/pipeline/syntax/
- Ansible Documentation: https://docs.ansible.com/
- GitHub Actions Documentation: https://docs.github.com/actions
- React Documentation: https://react.dev/
- Vite Documentation: https://vite.dev/
- Node.js Documentation: https://nodejs.org/docs/
- Express Documentation: https://expressjs.com/
- MongoDB Documentation: https://www.mongodb.com/docs/
- Docker Official Node Images: https://hub.docker.com/_/node
- Docker Official MongoDB Image: https://hub.docker.com/_/mongo
