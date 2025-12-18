# E-Commerce Backend - Spring Boot Mid-Term Project

## Project Overview

This is a comprehensive e-commerce backend system built with Spring Boot, implementing full CRUD operations, JWT authentication, and Rwandan location hierarchy integration.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Postman Testing Guide](#postman-testing-guide)
- [Setup Instructions](#setup-instructions)
- [Relationships](#relationships)

## Features

✅ Complete CRUD operations for all entities  
✅ JWT-based authentication (Register & Login)  
✅ Rwandan administrative location hierarchy (Province → District → Sector → Cell → Village)  
✅ User location integration  
✅ Advanced query methods (findBy, existsBy)  
✅ Pagination and sorting  
✅ Role-based access control  
✅ E-commerce functionality (Products, Categories, Orders)  
✅ Comprehensive REST API

## Technology Stack

- **Framework**: Spring Boot 3.5.7
- **Language**: Java 21
- **Database**: PostgreSQL
- **Security**: Spring Security + JWT
- **API**: RESTful Web Services
- **ORM**: JPA/Hibernate
- **Build Tool**: Maven

## Project Structure

```
src/main/java/com/midterm/exams/
├── entity/           # JPA Entities
│   ├── User.java
│   ├── Role.java
│   ├── UserProfile.java
│   ├── Product.java
│   ├── Category.java
│   ├── Order.java
│   ├── OrderItem.java
│   ├── Province.java
│   ├── District.java
│   ├── Sector.java
│   ├── Cell.java
│   └── Village.java
├── repository/       # Spring Data JPA Repositories
├── service/          # Business Logic Layer
├── controller/       # REST Controllers
├── dto/             # Data Transfer Objects
├── security/         # Security Configuration
└── MidTermApplication.java
```

## Database Schema

### Entities

1. **Province** (id, code, name)
2. **District** (id, code, name, province_id)
3. **Sector** (id, code, name, district_id)
4. **Cell** (id, code, name, sector_id)
5. **Village** (id, code, name, cell_id)
6. **User** (id, username, password, email, firstName, lastName, phoneNumber, enabled, createdAt, village_id)
7. **UserProfile** (id, bio, address, dateOfBirth, profilePictureUrl, user_id)
8. **Role** (id, name)
9. **Product** (id, name, description, price, stockQuantity, imageUrl, available, createdAt, updatedAt)
10. **Category** (id, name, description)
11. **Order** (id, orderNumber, status, totalAmount, createdAt, updatedAt, user_id)
12. **OrderItem** (id, quantity, unitPrice, totalPrice, order_id, product_id)

### Relationships

- **One-to-One**: User ↔ UserProfile
- **Many-to-One**: District → Province, Sector → District, Cell → Sector, Village → Cell, User → Village, Order → User
- **One-to-Many**: Province → Districts, District → Sectors, Sector → Cells, Cell → Villages, User → Orders, Product → OrderItems, Order → OrderItems
- **Many-to-Many**: User ↔ Role, Product ↔ Category

## API Endpoints

### Authentication Endpoints

#### 1. Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "Muhire Hillary",
  "password": "password123",
  "email": "midesem@gmail.com",
  "firstName": "Muhire",
  "lastName": "Hillary",
  "phoneNumber": "+250788123456",
  "villageId": 1
}
```

#### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "roles": ["USER"]
}
```

### User Endpoints

#### Get All Users
```http
GET /api/users
```

#### Get Users with Pagination
```http
GET /api/users/paginated?page=0&size=10&sortBy=id
```

#### Get User by ID
```http
GET /api/users/{id}
```

#### Create User
```http
POST /api/users
Content-Type: application/json

{
  "username": "jane_doe",
  "password": "password123",
  "email": "jane@example.com",
  "firstName": "Jane",
  "lastName": "Doe",
  "phoneNumber": "+250788654321",
  "enabled": true,
  "village": { "id": 1 }
}
```

#### Update User
```http
PUT /api/users/{id}
Content-Type: application/json

{
  "firstName": "Jane Updated",
  "lastName": "Doe",
  "email": "jane.updated@example.com",
  "phoneNumber": "+250788999999"
}
```

#### Delete User
```http
DELETE /api/users/{id}
```

#### Find Users by First Name
```http
GET /api/users/first-name/{firstName}
```

#### Find Users by Last Name
```http
GET /api/users/last-name/{lastName}
```

#### Check if Username Exists
```http
GET /api/users/exists/username/{username}
```

#### Check if Email Exists
```http
GET /api/users/exists/email/{email}
```

#### Get Users by Province Code
```http
GET /api/users/province/code/{provinceCode}
```

#### Get Users by Province Name
```http
GET /api/users/province/name/{provinceName}
```

#### Get Users by District Code
```http
GET /api/users/district/code/{districtCode}
```

#### Get Users by Sector Code
```http
GET /api/users/sector/code/{sectorCode}
```

#### Get Users by Village Code
```http
GET /api/users/village/code/{villageCode}
```

### Product Endpoints

#### Get All Products
```http
GET /api/products
```

#### Get Products with Pagination
```http
GET /api/products/paginated?page=0&size=10
```

#### Get Product by ID
```http
GET /api/products/{id}
```

#### Create Product
```http
POST /api/products
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High performance laptop",
  "price": 1000.00,
  "stockQuantity": 50,
  "imageUrl": "https://example.com/laptop.jpg",
  "available": true
}
```

#### Update Product
```http
PUT /api/products/{id}
Content-Type: application/json

{
  "name": "Laptop Pro",
  "price": 1200.00,
  "stockQuantity": 45
}
```

#### Delete Product
```http
DELETE /api/products/{id}
```

#### Get Available Products
```http
GET /api/products/available/{true}
```

#### Search Products by Name
```http
GET /api/products/search/{name}
```

#### Get Products by Price Range
```http
GET /api/products/price-range?minPrice=100&maxPrice=500
```

#### Get Products Sorted by Price (Ascending)
```http
GET /api/products/sorted/price-asc
```

#### Get Products Sorted by Price (Descending)
```http
GET /api/products/sorted/price-desc
```

### Category Endpoints

#### Get All Categories
```http
GET /api/categories
```

#### Get Category by ID
```http
GET /api/categories/{id}
```

#### Create Category
```http
POST /api/categories
Content-Type: application/json

{
  "name": "Electronics",
  "description": "Electronic products and gadgets"
}
```

#### Update Category
```http
PUT /api/categories/{id}
```

#### Delete Category
```http
DELETE /api/categories/{id}
```

#### Search Categories
```http
GET /api/categories/search/{name}
```

### Order Endpoints

#### Get All Orders
```http
GET /api/orders
```

#### Get Orders with Pagination
```http
GET /api/orders/paginated?page=0&size=10
```

#### Get Order by ID
```http
GET /api/orders/{id}
```

#### Create Order
```http
POST /api/orders
Content-Type: application/json

{
  "status": "PENDING",
  "totalAmount": 1500.00,
  "user": { "id": 1 },
  "orderItems": [
    {
      "quantity": 2,
      "unitPrice": 500.00,
      "totalPrice": 1000.00,
      "product": { "id": 1 }
    }
  ]
}
```

#### Update Order
```http
PUT /api/orders/{id}
```

#### Delete Order
```http
DELETE /api/orders/{id}
```

#### Get Orders by User
```http
GET /api/orders/user/{userId}
```

#### Get Orders by Status
```http
GET /api/orders/status/{status}
```

**Order Status Values**: `PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`

### Location Endpoints

#### Province Endpoints
- `GET /api/locations/provinces` - Get all provinces
- `GET /api/locations/provinces/{id}` - Get province by ID
- `POST /api/locations/provinces` - Create province
- `PUT /api/locations/provinces/{id}` - Update province
- `DELETE /api/locations/provinces/{id}` - Delete province

#### District Endpoints
- `GET /api/locations/districts` - Get all districts
- `GET /api/locations/districts/{id}` - Get district by ID
- `GET /api/locations/districts/province/{provinceCode}` - Get districts by province
- `POST /api/locations/districts` - Create district

#### Sector Endpoints
- `GET /api/locations/sectors` - Get all sectors
- `GET /api/locations/sectors/{id}` - Get sector by ID
- `GET /api/locations/sectors/district/{districtCode}` - Get sectors by district
- `POST /api/locations/sectors` - Create sector

#### Cell Endpoints
- `GET /api/locations/cells` - Get all cells
- `GET /api/locations/cells/{id}` - Get cell by ID
- `POST /api/locations/cells` - Create cell

#### Village Endpoints
- `GET /api/locations/villages` - Get all villages
- `GET /api/locations/villages/{id}` - Get village by ID
- `POST /api/locations/villages` - Create village

## Postman Testing Guide

### Step 1: Setup Postman Environment

1. Open Postman
2. Create a new environment
3. Add variables:
   - `baseUrl`: `http://localhost:8080`
   - `token`: (will be set after login)

### Step 2: Test Authentication

#### 1. Register a New User
```json
POST {{baseUrl}}/api/auth/register
{
  "username": "testuser",
  "password": "test123",
  "email": "test@example.com",
  "firstName": "Test",
  "lastName": "User",
  "phoneNumber": "+250788123456"
}
```

**Expected Response**: 201 Created with user details

#### 2. Login
```json
POST {{baseUrl}}/api/auth/login
{
  "username": "testuser",
  "password": "test123"
}
```

**Expected Response**: 200 OK with JWT token
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "testuser",
  "email": "test@example.com",
  "roles": ["USER"]
}
```

Copy the token to the `token` variable in Postman.

### Step 3: Test User Endpoints

#### Get All Users
```
GET {{baseUrl}}/api/users
```
Add Authorization header: `Bearer {{token}}`

#### Get Users with Pagination
```
GET {{baseUrl}}/api/users/paginated?page=0&size=5
```

#### Get User by Province Code
```
GET {{baseUrl}}/api/users/province/code/01
```

### Step 4: Test Product Endpoints

#### Create a Product
```json
POST {{baseUrl}}/api/products
{
  "name": "Smartphone",
  "description": "Latest model smartphone",
  "price": 800.00,
  "stockQuantity": 100,
  "imageUrl": "https://example.com/phone.jpg",
  "available": true
}
```

#### Get All Products
```
GET {{baseUrl}}/api/products
```

#### Get Products by Price Range
```
GET {{baseUrl}}/api/products/price-range?minPrice=500&maxPrice=1000
```

### Step 5: Test Location Endpoints

#### Create a Province
```json
POST {{baseUrl}}/api/locations/provinces
{
  "code": "01",
  "name": "Kigali City"
}
```

#### Create a District
```json
POST {{baseUrl}}/api/locations/districts
{
  "code": "0101",
  "name": "Nyarugenge",
  "province": { "id": 1 }
}
```

#### Create Sectors, Cells, and Villages
Follow the same pattern, ensuring each child entity references its parent.

### Step 6: Test Order Endpoints

#### Create an Order
```json
POST {{baseUrl}}/api/orders
{
  "status": "PENDING",
  "totalAmount": 1500.00,
  "user": { "id": 1 },
  "orderItems": [
    {
      "quantity": 2,
      "unitPrice": 500.00,
      "totalPrice": 1000.00,
      "product": { "id": 1 }
    },
    {
      "quantity": 1,
      "unitPrice": 500.00,
      "totalPrice": 500.00,
      "product": { "id": 2 }
    }
  ]
}
```

#### Get Orders by Status
```
GET {{baseUrl}}/api/orders/status/PENDING
```

### Step 7: Test Advanced Queries

#### Check if Username Exists
```
GET {{baseUrl}}/api/users/exists/username/testuser
```

#### Find Products by Name
```
GET {{baseUrl}}/api/products/search/laptop
```

#### Get Users by District
```
GET {{baseUrl}}/api/users/district/code/0101
```

## Setup Instructions

### Prerequisites
- Java 21
- Maven 3.6+
- PostgreSQL 12+
- Postman (for testing)

### Database Setup

1. **Create PostgreSQL Database**
```sql
CREATE DATABASE Ecommerce;
```

2. **Configure application.properties**
The database configuration is already set in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/Ecommerce
spring.datasource.username=postgres
spring.datasource.password=your_password
```

3. **Update the password** in `application.properties` with your PostgreSQL password.

### Running the Application

1. **Clone/Navigate to the project directory**

2. **Build the project**
```bash
mvn clean install
```

3. **Run the application**
```bash
mvn spring-boot:run
```

Or run from your IDE by executing the `MidTermApplication.java` main class.

4. **Access the application**
- API Base URL: `http://localhost:8080`

### Initial Data Setup

You can manually create initial data through the API endpoints:

1. Create Provinces, Districts, Sectors, Cells, and Villages
2. Register users
3. Create products and categories
4. Create orders

## Relationships Summary

1. **One-to-One**: 
   - User ↔ UserProfile

2. **One-to-Many / Many-to-One**:
   - Province ↔ Districts
   - District ↔ Sectors
   - Sector ↔ Cells
   - Cell ↔ Villages
   - User ↔ Village (Many-to-One)
   - User ↔ Orders (One-to-Many)
   - Order ↔ OrderItems (One-to-Many)
   - Product ↔ OrderItems (One-to-Many)

3. **Many-to-Many**:
   - User ↔ Role (through user_roles table)
   - Product ↔ Category (through product_categories table)

## JPA Repository Methods Demonstrated

- **findBy methods**: Used in User, Product, Category repositories
- **existsBy methods**: Used to check existence of users, products, etc.
- **Sorting**: Using `findAllByOrderBy...Asc()` and `findAllByOrderBy...Desc()`
- **Pagination**: Using `Pageable` parameter in service methods
- **Custom Queries**: Using `@Query` annotation for complex queries (e.g., finding users by province)

## Security

- JWT-based authentication
- Password encryption using BCrypt
- Role-based access control
- Protected endpoints require authentication token

## Notes

- All timestamps are managed automatically
- Passwords are automatically hashed before storage
- JWT tokens expire after 24 hours
- Use the token in the Authorization header: `Bearer {token}`

## Testing Tips

1. Always register/login first to get your JWT token
2. Copy the token to Postman environment variable
3. Add `Authorization: Bearer {{token}}` header to protected endpoints
4. Use Postman's "Tests" tab to auto-save tokens from login response
5. Test pagination with different page sizes
6. Test error cases (invalid IDs, duplicate usernames, etc.)

## Support

For issues or questions, refer to the Spring Boot documentation or contact your instructor.

---

**Project Completed**: Mid-Term E-commerce Backend with Complete CRUD Operations and Rwandan Location Integration


