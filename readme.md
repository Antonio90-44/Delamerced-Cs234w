# HW 2: Authentication & Security
# Antonio De la Merced 01/27/26

## Overview
This homework extends the book review API by adding **user authentication** and **basic security practices**


## Users Collection

The `Users` collection in MongoDB Atlas contains the following fields:

Username
Email
Password
CreatedAt


## Security Best Practices 

- **JWT-based authentication** to protect sensitive routes  
- **Input validation** with `express-validator`  
- **Helmet middleware** for basic HTTP security headers  
- **Proper HTTP status codes** used throughout the API  


## API Endpoints

### 1. Register a User

POST /users
- **Content-Type:** `application/json`  
- **Body:**

```json
{
  "userName": "Antonio04",
  "password": "StrongPass123",
  "email": "antonio@example.com"
}

### 2. Login a user
POST /users/login
{
  "userName": "Antonio04",
  "password": "StrongPass123"
}
{
  "token": "<JWT_TOKEN_HERE>"
}
### 3. get all users 
Get /users
Authorization: Bearer <JWT_TOKEN_HERE>

##Test
* Register a new user using POST /users

* Login with that user to get a JWT token (POST /users/login)

* Access protected routes (GET /users, GET /users/:theUserName, PUT, DELETE) using the Authorization header:
