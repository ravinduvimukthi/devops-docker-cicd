# DevOps Automated Deployment Pipeline

A practical DevOps project demonstrating Docker
containerization and automated CI/CD using GitHub Actions.

## Technologies Used

- Node.js
- Express.js
- Docker
- Docker Hub
- GitHub Actions
- Git
- Supertest

## Features

- REST API development
- Docker containerization
- Automated API testing
- Automated Docker image building
- Automated Docker Hub publishing
- GitHub Actions CI/CD pipeline

## Docker Hub

https://hub.docker.com/r/ravindu1002/devops-task-api

## Run Locally

npm install
npm start

## Run with Docker

docker pull ravindu1002/devops-task-api:latest

docker run -d \
 --name devops-task-container \
 -p 3000:3000 \
 ravindu1002/devops-task-api:latest

## API Endpoints

GET /
GET /health
GET /tasks
POST /tasks
PUT /tasks/:id
DELETE /tasks/:id

## CI/CD Workflow

1. Push code to GitHub.
2. GitHub Actions installs dependencies.
3. Automated tests execute.
4. Docker image is built.
5. Image is published to Docker Hub.

## Future Improvements

- AWS EC2 deployment
- Nginx reverse proxy
- HTTPS configuration
