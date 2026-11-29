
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
                    set -eu

                    echo "Saving previous production images..."

                    BACKEND_CONTAINER=$(docker compose -p ems-production \
                    --env-file environments/production/production.env \
                    ps -q backend)

                    FRONTEND_CONTAINER=$(docker compose -p ems-production \
                    --env-file environments/production/production.env \
                    ps -q frontend)

                    if [ -z "$BACKEND_CONTAINER" ] || [ -z "$FRONTEND_CONTAINER" ]; then
                        echo "Previous production containers not found. Cannot perform rollback."
                        exit 1
                    fi

                    PREVIOUS_BACKEND=$(docker inspect "$BACKEND_CONTAINER" --format='{{.Image}}')
                    PREVIOUS_FRONTEND=$(docker inspect "$FRONTEND_CONTAINER" --format='{{.Image}}')

                    docker image tag "$PREVIOUS_BACKEND" ems-backend:rollback
                    docker image tag "$PREVIOUS_FRONTEND" ems-frontend:rollback

                    echo "Previous production images saved successfully"

                    echo "Deploying new production version..."

                    if docker compose -p ems-production \
                    --env-file environments/production/production.env \
                    up -d --force-recreate backend frontend; then

                        for attempt in $(seq 1 30); do
                            if curl -fsS http://localhost:5003/ >/dev/null 2>&1 && \
                               curl -fsS http://localhost:5176/ >/dev/null 2>&1; then
                                echo "PRODUCTION deployment verified successfully"
                                exit 0
                            fi
                            sleep 2
                        done
                    fi

                    echo "PRODUCTION deployment failed!"
                    echo "Starting automatic rollback..."

                    BACKEND_IMAGE=ems-backend:rollback \
                    FRONTEND_IMAGE=ems-frontend:rollback \
                    docker compose -p ems-production \
                    --env-file environments/production/production.env \
                    up -d --force-recreate backend frontend

                    for attempt in $(seq 1 30); do
                        if curl -fsS http://localhost:5003/ >/dev/null 2>&1 && \
                           curl -fsS http://localhost:5176/ >/dev/null 2>&1; then
                            echo "ROLLBACK SUCCESSFUL: Previous production version restored"
                            exit 1
                        fi
                        sleep 2
                    done

                    echo "CRITICAL: Rollback verification failed"
                    exit 1
                '''
            }
        }
    }
}
