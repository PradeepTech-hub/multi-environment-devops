pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {

        stage('Build Docker Images') {
            steps {
                sh '''
                    docker build -t ems-backend:latest ./backend
                    docker build -t ems-frontend:latest ./frontend
                '''
            }
        }

        stage('Deploy DEV') {
            steps {
                sh '''
                    docker compose -p multi-environment-devops \
                    --env-file environments/dev/dev.env \
                    up -d --force-recreate backend frontend

                    for attempt in $(seq 1 30); do
                        if curl -fsS http://localhost:5000/ >/dev/null 2>&1 && \
                           curl -fsS http://localhost:5173/ >/dev/null 2>&1; then
                            echo "DEV deployment verified successfully"
                            exit 0
                        fi
                        sleep 2
                    done

                    echo "DEV deployment verification failed"
                    exit 1
                '''
            }
        }

        stage('Automated API Tests') {
            steps {
                sh '''
                    docker run --rm --network host \
                    -v "$WORKSPACE:/workspace" \
                    -w /workspace \
                    node:22-alpine \
                    node --test tests/api.test.js
                '''
            }
        }

        stage('Deploy TEST') {
            steps {
                sh '''
                    docker compose -p ems-test \
                    --env-file environments/test/test.env \
                    up -d --force-recreate backend frontend

                    for attempt in $(seq 1 30); do
                        if curl -fsS http://localhost:5001/ >/dev/null 2>&1 && \
                           curl -fsS http://localhost:5174/ >/dev/null 2>&1; then
                            echo "TEST deployment verified successfully"
                            exit 0
                        fi
                        sleep 2
                    done

                    echo "TEST deployment verification failed"
                    exit 1
                '''
            }
        }

        stage('Deploy STAGING') {
            steps {
                sh '''
                    docker compose -p ems-staging \
                    --env-file environments/staging/staging.env \
                    up -d --force-recreate backend frontend

                    for attempt in $(seq 1 30); do
                        if curl -fsS http://localhost:5002/ >/dev/null 2>&1 && \
                           curl -fsS http://localhost:5175/ >/dev/null 2>&1; then
                            echo "STAGING deployment verified successfully"
                            exit 0
                        fi
                        sleep 2
                    done

                    echo "STAGING deployment verification failed"
                    exit 1
                '''
            }
        }

        stage('Deploy PRODUCTION') {
            steps {
                input message: 'Approve deployment to PRODUCTION?'

                sh '''
                    docker compose -p ems-production \
                    --env-file environments/production/production.env \
                    up -d --force-recreate backend frontend

                    for attempt in $(seq 1 30); do
                        if curl -fsS http://localhost:5003/ >/dev/null 2>&1 && \
                           curl -fsS http://localhost:5176/ >/dev/null 2>&1; then
                            echo "PRODUCTION deployment verified successfully"
                            exit 0
                        fi
                        sleep 2
                    done

                    echo "PRODUCTION deployment verification failed"
                    exit 1
                '''
            }
        }
    }
}
