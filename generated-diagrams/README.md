# Product API Architecture Diagrams

This directory contains AWS architecture diagrams generated for the Product API project based on the technical design specifications.

## Generated Diagrams

### 1. product-api-architecture.png
**High-Level Architecture Overview**
- Shows the main components: Client → API Gateway → Lambda Functions → DynamoDB
- Illustrates the serverless architecture pattern
- Displays the two Lambda functions (getProducts and getProductById)
- Shows DynamoDB as the data store

### 2. product-api-sequence.png
**API Flow Sequence Diagram**
- Detailed sequence showing request/response flow
- Two main flows:
  - GET /products (solid lines): Scan operation for all products
  - GET /products/{id} (dashed lines): GetItem operation for specific product
- Shows the complete request lifecycle from client to database and back

### 3. product-api-infrastructure.png
**Detailed Infrastructure Diagram**
- Comprehensive view of AWS services and their relationships
- Includes security components (IAM roles)
- Shows API Gateway endpoints configuration
- Details Lambda function runtime (Node.js 18.x)
- Displays DynamoDB table configuration (partition key, billing mode)

## Architecture Highlights

### Serverless Design
- **API Gateway**: REST API with CORS enabled for HTTP endpoint exposure
- **Lambda Functions**: Node.js 18.x runtime for business logic
- **DynamoDB**: On-demand billing with productId as partition key

### Security
- IAM roles with minimal permissions (DynamoDB read-only)
- No authentication required (prototype system)

### Scalability
- Auto-scaling Lambda functions
- DynamoDB on-demand scaling
- API Gateway throttling protection

### Data Flow
1. Client sends HTTP requests to API Gateway
2. API Gateway routes requests to appropriate Lambda functions
3. Lambda functions query DynamoDB for product data
4. Results are returned as JSON responses through the same path

## API Endpoints
- `GET /products` - Retrieve all products (Scan operation)
- `GET /products/{productId}` - Retrieve specific product (GetItem operation)

## Sample Response Format
```json
{
  "success": true,
  "data": [
    {
      "productId": "PROD-001",
      "name": "Product Name",
      "category": "Category",
      "price": 99.99,
      "availability": true
    }
  ],
  "count": 1
}
```

Generated on: 2025-12-03
Project: Product API (product-api-120320250851)
