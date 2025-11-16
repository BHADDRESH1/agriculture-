
import { User, Product, LoanApplication, Order, UserRole } from '../types';

export const MOCK_USERS: User[] = [
    { id: 'user_admin', name: 'Super Admin', email: 'admin@example.com', password: 'admin', role: UserRole.ADMIN, status: 'Active', registrationDate: '2023-01-01' },
    { id: 'user_farmer1', name: 'Ramesh Kumar', email: 'ramesh@example.com', password: 'password123', role: UserRole.FARMER, status: 'Active', registrationDate: '2023-05-10' },
    { id: 'user_buyer1', name: 'Sita Devi', email: 'sita@example.com', password: 'password123', role: UserRole.BUYER, status: 'Active', registrationDate: '2023-06-15' },
    { id: 'user_farmer2', name: 'Arjun Singh', email: 'arjun@example.com', password: 'password123', role: UserRole.FARMER, status: 'Blocked', registrationDate: '2023-07-20' },
    { id: 'user_landowner1', name: 'Priya Sharma', email: 'priya@example.com', password: 'password123', role: UserRole.LANDOWNER, status: 'Active', registrationDate: '2023-08-01' },
];

export const MOCK_PRODUCTS: Product[] = [
    { id: 'prod_1', name: 'Organic Tomatoes', farmerId: 'user_farmer1', farmerName: 'Ramesh Kumar', pricePerKg: 50, status: 'Pending', imageUrl: 'https://picsum.photos/400/300', location: 'Pune', stockKg: 100 },
    { id: 'prod_2', name: 'Basmati Rice', farmerId: 'user_farmer2', farmerName: 'Arjun Singh', pricePerKg: 120, status: 'Approved', imageUrl: 'https://picsum.photos/400/300', location: 'Haryana', stockKg: 500 },
    { id: 'prod_3', name: 'Fresh Mangoes', farmerId: 'user_farmer1', farmerName: 'Ramesh Kumar', pricePerKg: 200, status: 'Approved', imageUrl: 'https://picsum.photos/400/300', location: 'Ratnagiri', stockKg: 250 },
];

export const MOCK_LOAN_APPLICATIONS: LoanApplication[] = [
    { 
        id: 'loan_1', 
        userId: 'user_farmer1', 
        userName: 'Ramesh Kumar', 
        provider: 'AgriBank', 
        type: 'Crop Loan', 
        amount: 50000, 
        status: 'Approved', 
        date: '2023-09-01',
        paymentDetails: {
            transactionId: 'txn_loan_mock_456',
            paymentDate: '2023-09-02'
        }
    },
    { id: 'loan_2', userId: 'user_farmer2', userName: 'Arjun Singh', provider: 'Farmers Co-op', type: 'Machinery Loan', amount: 250000, status: 'Pending', date: '2023-09-05' },
    { id: 'loan_3', userId: 'user_farmer1', userName: 'Ramesh Kumar', provider: 'State Bank of Agriculture', type: 'Tractor Loan', amount: 700000, status: 'Rejected', date: '2023-09-02' },
];

export const MOCK_ORDERS: Order[] = [
    { 
        id: 'order_1', 
        buyerId: 'user_buyer1', 
        buyerName: 'Sita Devi', 
        items: [{ productId: 'prod_2', name: 'Basmati Rice', quantity: 10, price: 120 }], 
        totalAmount: 1200, 
        date: '2023-10-05', 
        status: 'Completed',
        paymentDetails: {
            transactionId: 'txn_mock_ord_123',
            paymentDate: '2023-10-05',
            amount: 1200
        }
    },
    { 
        id: 'order_2', 
        buyerId: 'user_buyer1', 
        buyerName: 'Sita Devi', 
        items: [{ productId: 'prod_3', name: 'Fresh Mangoes', quantity: 5, price: 200 }], 
        totalAmount: 1000, 
        date: '2023-10-08', 
        status: 'Completed',
        paymentDetails: {
            transactionId: 'txn_mock_ord_456',
            paymentDate: '2023-10-08',
            amount: 1000
        }
    },
];