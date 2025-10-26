# Frontend-Backend Connection Guide

## Overview
Your application consists of:
- **Backend**: Spring Boot REST API (Port 8080)
- **Frontend**: React Application (Port 8081)

## Key Connection Points

### 1. API Configuration
- **Frontend API Service**: `reactapp/src/services/api.js`
- **Backend Controller**: `springapp/src/main/java/com/examly/springapp/controller/ClubController.java`
- **API Base Path**: `/api/clubs`

### 2. CORS Configuration
CORS is configured in two places:
- `springapp/src/main/java/com/examly/springapp/configuration/CorsConfiguration.java`
- `springapp/src/main/java/com/examly/springapp/configuration/SecurityConfig.java`

### 3. Environment Configuration
- **React Environment**: `reactapp/.env`
- **Spring Properties**: `springapp/src/main/resources/application.properties`

## Running the Application

### Option 1: Use the startup script
```bash
./start-dev.sh
```

### Option 2: Manual startup
1. Start Backend:
   ```bash
   cd springapp
   mvn spring-boot:run
   ```

2. Start Frontend:
   ```bash
   cd reactapp
   npm start
   ```

## API Endpoints
- GET `/api/clubs/allClubs` - Get all clubs
- POST `/api/clubs/addClub` - Add new club
- GET `/api/clubs/{id}` - Get club by ID
- PUT `/api/clubs/{id}` - Update club
- DELETE `/api/clubs/{id}` - Delete club
- GET `/api/clubs/byCategory?category={category}` - Get clubs by category
- GET `/api/clubs/sortedByMemberCount` - Get clubs sorted by member count

## Troubleshooting
1. **CORS Issues**: Check that frontend URL is in CORS configuration
2. **Connection Refused**: Ensure backend is running on port 8080
3. **API Not Found**: Verify API base URL in frontend matches backend endpoints