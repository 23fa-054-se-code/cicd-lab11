pipeline {
    agent any
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Build') { steps { sh 'node --check app.js && node --check logic.js' } }
        stage('Test') { steps { sh 'node test.js' } }
        stage('Quality Check') {
            steps { sh 'npx --yes eslint@8 --no-eslintrc --env node,es2021 app.js logic.js test.js' }
        }
        stage('Docker Image') { steps { sh 'docker build -t myapp:${BUILD_NUMBER} .' } }
        stage('Deploy') {
            steps {
                sh 'docker rm -f myapp || true'
                sh 'docker run -d --name myapp -p 3000:3000 myapp:${BUILD_NUMBER}'
            }
        }
    }
}
