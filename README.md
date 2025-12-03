# Product API Project

A serverless REST API for accessing product specifications stored in DynamoDB. The API provides endpoints to retrieve product information including name, category, brand, and other flexible attributes in JSON format.

## Architecture

- **API Gateway**: REST API with CORS enabled
- **Lambda Functions**: Node.js 18.x functions for business logic
- **DynamoDB**: NoSQL database for flexible product data storage
- **CDK**: Infrastructure as Code using AWS CDK

## API Endpoints

### Base URL
```
https://y4t7w3jxr4.execute-api.us-east-1.amazonaws.com/prod/
```

### GET /products
Retrieve all products from the database.

**Response Format:**
```json
{
  "success": true,
  "data": [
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
  ],
  "count": 5
}
```

### GET /products/{productId}
Retrieve a specific product by ID.

**Parameters:**
- `productId` (path): The unique product identifier

**Success Response (200):**
```json
{
  "success": true,
  "data": {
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
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID INVALID-ID not found"
  }
}
```

## Sample Data

The system includes 5 sample products across different categories:

1. **PROD-001**: Wireless Bluetooth Headphones (Electronics)
2. **PROD-002**: Gaming Laptop (Electronics)
3. **PROD-003**: Cotton T-Shirt (Clothing)
4. **PROD-004**: JavaScript: The Good Parts (Books)
5. **PROD-005**: Ergonomic Office Chair (Home & Garden)

## Testing the API

### Using curl

```bash
# Get all products
curl "https://y4t7w3jxr4.execute-api.us-east-1.amazonaws.com/prod/products"

# Get specific product
curl "https://y4t7w3jxr4.execute-api.us-east-1.amazonaws.com/prod/products/PROD-001"

# Test error handling
curl "https://y4t7w3jxr4.execute-api.us-east-1.amazonaws.com/prod/products/INVALID-ID"
```

### Using JavaScript fetch

```javascript
// Get all products
fetch('https://y4t7w3jxr4.execute-api.us-east-1.amazonaws.com/prod/products')
  .then(response => response.json())
  .then(data => console.log(data));

// Get specific product
fetch('https://y4t7w3jxr4.execute-api.us-east-1.amazonaws.com/prod/products/PROD-001')
  .then(response => response.json())
  .then(data => console.log(data));
```

## Deployment

### Prerequisites
- AWS CLI configured with appropriate permissions
- Node.js 18+ installed
- AWS CDK CLI installed

### Deploy the Stack

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Set environment variables
export CDK_DEFAULT_ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
export CDK_DEFAULT_REGION=$(aws configure get region || echo "us-east-1")

# Deploy the stack
npx cdk deploy --require-approval never

# Populate sample data
aws lambda invoke --function-name <PopulateDataFunctionName> --invocation-type RequestResponse /tmp/response.json
```

### Clean Up

```bash
# Destroy the stack
npx cdk destroy
```

## AWS Resources Created

- **DynamoDB Table**: ProductsTable120320250851
- **Lambda Functions**:
  - GetProductsFunction120320250851
  - GetProductByIdFunction120320250851
  - PopulateDataFunction120320250851
- **API Gateway**: ProductApi120320250851
- **IAM Roles**: Service roles for Lambda functions with minimal permissions

## Security Features

- CORS enabled for web applications
- Minimal IAM permissions (read-only for API functions)
- Input validation and error handling
- Structured error responses

## Flexible Schema Support

The DynamoDB table supports flexible JSON schemas, allowing different product types to have varying attributes while maintaining core fields (productId, name, category, brand).

## Performance Considerations

- DynamoDB provisioned capacity with auto-scaling enabled
- Lambda functions optimized for cold start performance
- API Gateway caching disabled for real-time data access
