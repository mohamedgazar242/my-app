pipeline {
    agent any

    environment {
        DOCKER_HUB_CREDENTIALS = credentials('dockerhub-creds')
        IMAGE_PREFIX = "yourdockerhubuser/myapp"
        IMAGE_TAG    = "${env.BUILD_NUMBER}"
    }

    stages {

        stage('Checkout') {
            steps {
                echo '📥 جاري تحميل الكود من GitHub...'
                git branch: 'main', url: 'https://github.com/youruser/my-app.git'
            }
        }

        stage('Build Images') {
            steps {
                echo '🔨 جاري بناء الـ Docker images...'
                sh "docker build -t ${IMAGE_PREFIX}-frontend:${IMAGE_TAG} ./frontend"
                sh "docker build -t ${IMAGE_PREFIX}-backend:${IMAGE_TAG}  ./backend"
            }
        }

        stage('Test') {
            steps {
                echo '🧪 جاري تشغيل الـ Tests...'
                sh """
                    docker run --rm \
                      ${IMAGE_PREFIX}-backend:${IMAGE_TAG} \
                      npm test
                """
            }
        }

        stage('Push to Docker Hub') {
            steps {
                echo '📤 جاري رفع الـ images على Docker Hub...'
                sh "echo ${DOCKER_HUB_CREDENTIALS_PSW} | docker login -u ${DOCKER_HUB_CREDENTIALS_USR} --password-stdin"
                sh "docker push ${IMAGE_PREFIX}-frontend:${IMAGE_TAG}"
                sh "docker push ${IMAGE_PREFIX}-backend:${IMAGE_TAG}"
            }
        }

        stage('Deploy') {
            steps {
                echo '🚀 جاري النشر على السيرفر...'
                sh """
                    IMAGE_TAG=${IMAGE_TAG} \
                    docker-compose up -d --force-recreate
                """
            }
        }
    }

    post {
        success {
            echo "✅ تم النشر بنجاح! الإصدار: ${IMAGE_TAG}"
        }
        failure {
            echo '❌ فشل الـ Pipeline! يرجى مراجعة الـ logs'
        }
    }
}
