
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/PradeepTech-hub/multi-environment-devops.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker build -t ems-backend:latest ./backend'
                sh 'docker build -t ems-frontend:latest ./frontend'
            }
        }

        stage('Deploy DEV') {
            steps {
                sh 'docker compose --env-file environments/dev/dev.env up -d'
            }
        }

        stage('Deploy TEST') {
            steps {
                sh 'docker compose -p ems-test --env-file environments/test/test.env up -d'
            }
        }

        stage('Deploy STAGING') {
            steps {
                sh 'docker compose -p ems-staging --env-file environments/staging/staging.env up -d'
            }
        }

        stage('Deploy PRODUCTION') {
            steps {
                input message: 'Approve deployment to PRODUCTION?'
                sh 'docker compose -p ems-production --env-file environments/production/production.env up -d'
            }
        }
    }
}

