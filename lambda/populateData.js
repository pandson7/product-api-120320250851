const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
    {
        productId: 'PROD-001',
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        brand: 'TechBrand',
        price: 99.99,
        description: 'High-quality wireless headphones with noise cancellation',
        specifications: {
            batteryLife: '30 hours',
            connectivity: 'Bluetooth 5.0',
            weight: '250g'
        },
        availability: true,
        tags: ['wireless', 'bluetooth', 'headphones', 'audio']
    },
    {
        productId: 'PROD-002',
        name: 'Gaming Laptop',
        category: 'Electronics',
        brand: 'GameTech',
        price: 1299.99,
        description: 'High-performance gaming laptop with RTX graphics',
        specifications: {
            processor: 'Intel i7-12700H',
            memory: '16GB DDR4',
            storage: '512GB SSD',
            graphics: 'RTX 3060'
        },
        availability: true,
        tags: ['gaming', 'laptop', 'computer', 'rtx']
    },
    {
        productId: 'PROD-003',
        name: 'Cotton T-Shirt',
        category: 'Clothing',
        brand: 'ComfortWear',
        price: 24.99,
        description: 'Comfortable 100% cotton t-shirt',
        specifications: {
            material: '100% Cotton',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['White', 'Black', 'Navy', 'Gray'],
            care: 'Machine washable'
        },
        availability: true,
        tags: ['cotton', 'tshirt', 'casual', 'comfortable']
    },
    {
        productId: 'PROD-004',
        name: 'JavaScript: The Good Parts',
        category: 'Books',
        brand: 'TechBooks',
        price: 29.99,
        description: 'Essential JavaScript programming guide',
        specifications: {
            author: 'Douglas Crockford',
            isbn: '978-0596517748',
            pages: 176,
            publisher: "O'Reilly Media",
            language: 'English'
        },
        availability: true,
        tags: ['javascript', 'programming', 'technical', 'development']
    },
    {
        productId: 'PROD-005',
        name: 'Ergonomic Office Chair',
        category: 'Home & Garden',
        brand: 'ComfortSeating',
        price: 299.99,
        description: 'Ergonomic office chair with lumbar support',
        specifications: {
            dimensions: '26" W x 26" D x 40-44" H',
            weight: '35 lbs',
            material: 'Mesh and fabric',
            features: ['Adjustable height', 'Lumbar support', '360° swivel']
        },
        availability: true,
        tags: ['office', 'chair', 'ergonomic', 'furniture']
    }
];

exports.handler = async (event) => {
    try {
        console.log('Populating sample data...');
        
        for (const product of sampleProducts) {
            const command = new PutCommand({
                TableName: process.env.PRODUCTS_TABLE_NAME,
                Item: product,
            });
            
            await docClient.send(command);
            console.log(`Added product: ${product.productId}`);
        }
        
        console.log('Sample data population completed');
        
        return {
            Status: 'SUCCESS',
            PhysicalResourceId: 'sample-data-population',
            Data: {
                Message: 'Sample data populated successfully',
                ProductCount: sampleProducts.length
            }
        };
    } catch (error) {
        console.error('Error populating data:', error);
        return {
            Status: 'FAILED',
            PhysicalResourceId: 'sample-data-population',
            Reason: error.message
        };
    }
};
