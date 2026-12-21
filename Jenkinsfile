pipeline {
    agent any
    options { disableConcurrentBuilds(); timestamps(); skipDefaultCheckout() }
    triggers { githubPush() }
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Install dependencies') {
            steps { sh 'npm ci' }
        }
        stage('Test') {
            steps { sh 'npm test' }
        }
        stage('Deploy and restart') {
            steps { sh '/usr/local/bin/workshop-deploy frontend "$WORKSPACE"' }
        }
        stage('Verify deployment') {
            steps { sh 'curl --fail --silent --show-error http://127.0.0.1:3000/health' }
        }
    }
    post {
        success { echo 'Deployment successful' }
        failure { echo 'Build failed. Inspect the console log.' }
    }
}
