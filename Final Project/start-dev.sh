#!/bin/bash

echo "Starting development environment..."

# Start backend (Spring Boot)
echo "Starting Spring Boot backend on port 8080..."
cd springapp
mvn spring-boot:run &
BACKEND_PID=$!

# Wait for backend to start
sleep 10

# Start frontend (React)
echo "Starting React frontend on port 8081..."
cd ../reactapp
npm start &
FRONTEND_PID=$!

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Backend running on: http://localhost:8080"
echo "Frontend running on: http://localhost:8081"
echo "Press Ctrl+C to stop both services"

# Wait for user to stop
wait