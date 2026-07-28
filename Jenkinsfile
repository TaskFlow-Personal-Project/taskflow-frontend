pipeline {
    agent any

    environment {
        APP_NAME = 'taskflow-frontend'
        DOCKER_IMAGE_NAME = 'taskflow-frontend'

        AWS_REGION = 'ap-northeast-2'
        AWS_ACCOUNT_ID = '533267241467'
        ECR_REPOSITORY = 'taskflow-frontend'
        ECR_URI = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPOSITORY}"

        VITE_API_BASE_URL = 'http://a9f65a2e038ee4a51a35841dde8f400f-50897726.ap-northeast-2.elb.amazonaws.com:8080'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checkout source code'
                checkout scm
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Build Docker image (npm build inside Dockerfile)'
                sh 'docker build --build-arg VITE_API_BASE_URL=${VITE_API_BASE_URL} -t ${DOCKER_IMAGE_NAME}:latest .'
            }
        }

        stage('ECR Login') {
            steps {
                echo 'Login to Amazon ECR'
                sh '''
                    aws ecr get-login-password --region ${AWS_REGION} | \
                    docker login \
                    --username AWS \
                    --password-stdin \
                    ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
                '''
            }
        }

        stage('Docker Push') {
            steps {
                echo 'Push Docker image to Amazon ECR'
                sh '''
                    docker tag ${DOCKER_IMAGE_NAME}:latest ${ECR_URI}:latest
                    docker push ${ECR_URI}:latest
                '''
            }
        }

        stage('Deploy to EKS') {
            steps {
                echo 'Rollout restart on EKS'
                sh '''
                    kubectl rollout restart deployment/taskflow-frontend -n taskflow
                    kubectl rollout status deployment/taskflow-frontend -n taskflow --timeout=300s
                '''
            }
        }
    }

    post {
        success {
            echo 'Jenkins pipeline completed successfully.'
        }
        failure {
            echo 'Jenkins pipeline failed.'
        }
        always {
            cleanWs()
        }
    }
}