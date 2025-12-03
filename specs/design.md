# Technical Design Document

## Architecture Overview

The Product API system follows a serverless architecture pattern using AWS services. The system consists of API Gateway for request handling, Lambda functions for business logic, and DynamoDB for data persistence.

## System Components

### 1. API Gateway
- **Purpose**: HTTP endpoint exposure and request routing
- **Configuration**: REST API with CORS enabled
- **Endpoints**:
  - `GET /products` - Retrieve all products
  - `GET /products/{productId}` - Retrieve specific product

### 2. Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles GET /products requests
  - `getProductById` - Handles GET /products/{productId} requests
- **Environment Variables**:
  - `PRODUCTS_TABLE_NAME` - DynamoDB table name

### 3. DynamoDB Table
- **Table Name**: `Products`
- **Partition Key**: `productId` (String)
- **Billing Mode**: On-demand
- **Schema**: Flexible JSON structure supporting various product attributes

### 4. Sample Data Structure
```json
{
  "productId": "PROD-001",
  "name": "Wireless Bluetooth Headphones",
  "category": "Electronics",
  "brand": "TechBrand",
  "price": 99.99,
  "description": "High-quality wireless headphones with noise cancellation",
  "specifications": {
    "batteryLife": "30 hours",
    "connectivity": "Bluetooth 5.0",
    "weight": "250g"
  },
  "availability": true,
  "tags": ["wireless", "bluetooth", "headphones", "audio"]
}
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "data": [
    {
      "productId": "PROD-001",
      "name": "Product Name",
      "category": "Category",
      "brand": "Brand Name",
      // ... additional flexible attributes
    }
  ],
  "count": 1
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID PROD-999 not found"
  }
}
```

## Sequence Diagrams

### Get All Products Flow
```
Client -> API Gateway: GET /products
API Gateway -> Lambda (getProducts): Invoke
Lambda -> DynamoDB: Scan products table
DynamoDB -> Lambda: Return product list
Lambda -> API Gateway: JSON response
API Gateway -> Client: HTTP 200 + products
```

### Get Product by ID Flow
```
Client -> API Gateway: GET /products/{id}
API Gateway -> Lambda (getProductById): Invoke with productId
Lambda -> DynamoDB: GetItem by productId
DynamoDB -> Lambda: Return product or empty
Lambda -> API Gateway: JSON response (200 or 404)
API Gateway -> Client: HTTP response
```

## Infrastructure Components

### CDK Stack Structure
- **API Gateway**: REST API with resource and method configurations
- **Lambda Functions**: Individual functions with proper IAM roles
- **DynamoDB Table**: Products table with on-demand billing
- **IAM Roles**: Lambda execution roles with DynamoDB permissions

### Security Considerations
- Lambda functions have minimal IAM permissions (DynamoDB read-only)
- API Gateway configured with appropriate throttling
- No authentication required (prototype system)

## Data Initialization

### Sample Data Categories
1. **Electronics**: Laptops, phones, headphones, tablets
2. **Clothing**: Shirts, pants, shoes, accessories
3. **Books**: Fiction, non-fiction, technical, educational
4. **Home & Garden**: Furniture, tools, decorations

### Flexible Schema Examples
- Electronics: specifications object with technical details
- Clothing: size arrays, color options, material information
- Books: author, ISBN, publication date, page count
- Home & Garden: dimensions, materials, assembly requirements

## Performance Considerations
- DynamoDB on-demand scaling for variable workloads
- Lambda cold start optimization with minimal dependencies
- API Gateway caching disabled for prototype (real-time data)
- Efficient DynamoDB queries using partition key access patterns

## Deployment Strategy
- Single CDK stack deployment
- Automatic sample data population via Lambda custom resource
- Output API Gateway endpoint URL for testing
- No CI/CD pipeline (simple CDK deploy command)
