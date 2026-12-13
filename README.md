# Multi-Environment DevOps Deployment

A Docker Compose and Jenkins-based DevOps project that deploys an Employee Management System across development, test, staging and production environments.

## Overview

This repository demonstrates how an application can be containerized, tested and promoted through separate environments using versioned Docker images and automated deployment stages.

The project contains:

- a React and Vite employee management frontend;
- a Node.js and Express REST API;
- MongoDB for employee data;
- Dockerfiles for the frontend and backend;
- Docker Compose for multi-service orchestration;
- Jenkins for build, deployment, approval and rollback;
- GitHub Actions for pull-request API testing;
- environment-specific configuration for four deployment targets.

## Application Features

The Employee Management System provides:

- employee dashboard statistics;
- employee directory with search;
- department summaries;
- add employee;
- edit employee;
- delete employee;
- administrator profile settings;
- light and dark UI themes.

The frontend is implemented in [frontend/src/App.jsx](frontend/src/App.jsx). The REST API is implemented in [backend/server.js](backend/server.js).

## Architecture

```mermaid
flowchart LR
    Developer[Developer] --> Git[GitHub]
    Git --> Jenkins[Jenkins Pipeline]
    Git --> GHA[GitHub Actions PR Tests]
    Jenkins --> Build[Build Docker Images]
    Build --> Dev[Development]
    Build --> Test[Test]
    Build --> Staging[Staging]
    Build --> Production[Production]
    Dev --> DevDB[(employeeDB_dev)]
    Test --> TestDB[(employeeDB_test)]
    Staging --> StagingDB[(employeeDB_staging)]
    Production --> ProductionDB[(employeeDB_production)]
```

Jenkins builds versioned images:

- `ems-backend:<BUILD_NUMBER>`
- `ems-frontend:<BUILD_NUMBER>`

It then deploys them to development, test, staging and production. Docker Compose starts MongoDB, the Express backend and the React frontend for each environment.

## Environment Configuration

| Environment | Frontend | Backend | MongoDB host | Database | Compose project |
|---|---:|---:|---:|---|---|
| Development | 5173 | 5000 | 27018 | `employeeDB_dev` | `multi-environment-devops` |
| Test | 5174 | 5001 | 27019 | `employeeDB_test` | `ems-test` |
| Staging | 5175 | 5002 | 27020 | `employeeDB_staging` | `ems-staging` |
| Production | 5176 | 5003 | 27021 | `employeeDB_production` | `ems-production` |

Environment files are stored in [environments/](environments/):

- [environments/dev/dev.env](environments/dev/dev.env)
- [environments/test/test.env](environments/test/test.env)
- [environments/staging/staging.env](environments/staging/staging.env)
- [environments/production/production.env](environments/production/production.env)

## Technology Stack

| Technology | Use |
|---|---|
| React 19 | Frontend user interface |
| Vite | Frontend development server and build tooling |
| Node.js 22 | Backend and test runtime |
| Express 5 | REST API |
| MongoDB 8 | Employee database |
| Docker | Container image packaging |
| Docker Compose | Multi-container application orchestration |
| Jenkins | Build, deployment and rollback pipeline |
| GitHub Actions | Pull-request continuous integration |
| Git and GitHub | Source control and collaboration |

Kubernetes and Ansible are not implemented in the current repository.

## Project Structure

```text
multi-environment-devops/
├── backend/
│   ├── config/db.js
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
├── environments/
│   ├── dev/dev.env
│   ├── test/test.env
│   ├── staging/staging.env
│   └── production/production.env
├── tests/api.test.js
├── .github/workflows/pr-tests.yml
├── docker-compose.yml
├── Jenkinsfile
└── info.md
```

## Prerequisites

- Git
- Docker Engine
- Docker Compose plugin
- Node.js 22 or compatible runtime
- Jenkins with Docker access for pipeline execution

## Quick Start

Change to the project root:

```bash
cd /home/pradeep/multi-environment-devops
```

### 1. Install frontend dependencies

```bash
cd frontend
npm ci
```

### 2. Install backend dependencies

```bash
cd ../backend
npm ci
cd ..
```

### 3. Build Docker images

```bash
docker build -t ems-backend:v1 ./backend
docker build -t ems-frontend:v1 ./frontend
```

### 4. Start development

```bash
BACKEND_IMAGE=ems-backend:v1 FRONTEND_IMAGE=ems-frontend:v1 \
docker compose -p multi-environment-devops \
  --env-file environments/dev/dev.env \
  up -d
```

Open:

- frontend: `http://localhost:5173`
- backend health: `http://localhost:5000`
- employee API: `http://localhost:5000/api/employees`

### 5. Verify containers

```bash
docker compose -p multi-environment-devops ps
docker compose -p multi-environment-devops logs backend
curl -fsS http://localhost:5000/
curl -fsS http://localhost:5000/api/employees
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend health response |
| GET | `/api/employees` | Fetch all employees |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/:id` | Update an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

## API Test

The test performs employee CRUD operations and cleans up the temporary employee.

```bash
API_URL=http://localhost:5000 node --test tests/api.test.js
```

The test verifies:

- GET returns an array;
- POST returns HTTP 201;
- PUT changes the employee role;
- DELETE returns HTTP 200;
- the temporary employee is removed.

## Jenkins Pipeline

The pipeline in [Jenkinsfile](Jenkinsfile) performs these stages:

1. build backend and frontend Docker images;
2. deploy development;
3. verify development frontend and backend;
4. run the automated API CRUD test;
5. deploy test;
6. deploy staging;
7. require approval before production;
8. save previous production image tags;
9. deploy the new production version;
10. roll back to the previous images if verification fails.

Docker image tags use the Jenkins build number:

```text
ems-backend:<BUILD_NUMBER>
ems-frontend:<BUILD_NUMBER>
```

The production rollback uses versioned tags such as:

```text
ems-backend:rollback-<BUILD_NUMBER>
ems-frontend:rollback-<BUILD_NUMBER>
```

## GitHub Actions CI

[.github/workflows/pr-tests.yml](.github/workflows/pr-tests.yml) runs for pull requests targeting `main`.

The workflow:

- starts MongoDB 8;
- installs backend dependencies;
- starts the Express API;
- waits for backend readiness;
- runs the Node.js API CRUD test.

This workflow performs testing. It does not deploy application containers.

## Cleanup

Stop one environment without removing the named MongoDB volume:

```bash
docker compose -p multi-environment-devops \
  --env-file environments/dev/dev.env \
  down
```

Use the same pattern with `ems-test`, `ems-staging` or `ems-production` to stop the other environments.

## Security and Limitations

The project implements environment separation through Docker Compose project names, host ports and separate database names. It does not provide Kubernetes namespace isolation, user authentication, TLS, secrets management, Kubernetes RBAC, network policies or automated database backup.

For a production platform, consider:

- Kubernetes or another cluster orchestrator;
- Helm or Kustomize;
- Ansible or infrastructure-as-code tools;
- a private container registry;
- HTTPS and authentication;
- secret vault integration;
- monitoring and alerting;
- image and dependency scanning;
- database backup and restore procedures.

## Documentation

See [info.md](info.md) for complete project analysis, architecture diagrams, deployment workflow, testing information, demonstration guide, PPT outline and viva questions.

## References

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
