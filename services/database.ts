import { User, Product, LoanApplication, Order, UserRole } from '../types';
import { MOCK_USERS, MOCK_PRODUCTS, MOCK_LOAN_APPLICATIONS, MOCK_ORDERS } from './mockData';

const DB_KEY = 'krishiSahayDB';

interface Database {
    users: User[];
    products: Product[];
    loanApplications: LoanApplication[];
    orders: Order[];
}

const getDB = (): Database => {
    const dbString = localStorage.getItem(DB_KEY);
    return dbString ? JSON.parse(dbString) : { users: [], products: [], loanApplications: [], orders: [] };
};

const saveDB = (db: Database) => {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
};

export const initializeDB = () => {
    let db = getDB();
    if (db.users.length === 0) {
        db.users = MOCK_USERS;
    }
    if (db.products.length === 0) {
        db.products = MOCK_PRODUCTS;
    }
    if (db.loanApplications.length === 0) {
        db.loanApplications = MOCK_LOAN_APPLICATIONS;
    }
     if (db.orders.length === 0) {
        db.orders = MOCK_ORDERS;
    }
    saveDB(db);
};

// --- User Functions ---
export const getUsers = (): User[] => getDB().users;
export const getUserByEmail = (email: string): User | undefined => getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
export const addUser = (userData: { name: string, email: string, password?: string, role: UserRole }): User => {
    const db = getDB();
    const newUser: User = {
        id: `user_${Date.now()}`,
        ...userData,
        password: userData.password || 'password123', // should be hashed
        status: 'Active',
        registrationDate: new Date().toISOString().split('T')[0],
    };
    db.users.push(newUser);
    saveDB(db);
    return newUser;
};
export const updateUser = (updatedUser: User): User | undefined => {
    const db = getDB();
    const userIndex = db.users.findIndex(u => u.id === updatedUser.id);
    if (userIndex > -1) {
        db.users[userIndex] = { ...db.users[userIndex], ...updatedUser };
        saveDB(db);
        return db.users[userIndex];
    }
    return undefined;
};
export const updateUserStatus = (userId: string, status: 'Active' | 'Blocked'): User | undefined => {
    const db = getDB();
    const userIndex = db.users.findIndex(u => u.id === userId);
    if (userIndex > -1) {
        db.users[userIndex].status = status;
        saveDB(db);
        return db.users[userIndex];
    }
    return undefined;
};


// --- Product Functions ---
export const getProducts = (): Product[] => getDB().products;
export const updateProductStatus = (productId: string, status: 'Approved' | 'Rejected'): Product | undefined => {
    const db = getDB();
    const productIndex = db.products.findIndex(p => p.id === productId);
    if (productIndex > -1) {
        db.products[productIndex].status = status;
        saveDB(db);
        return db.products[productIndex];
    }
    return undefined;
};

// --- Order Functions ---
export const getOrders = (): Order[] => getDB().orders;
export const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'paymentDetails'>) => {
    const db = getDB();
    const newOrder: Order = {
        ...orderData,
        id: `order_${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
    };
    if (newOrder.status === 'Completed') {
        newOrder.paymentDetails = {
            transactionId: `txn_ord_${Date.now()}`,
            paymentDate: newOrder.date,
            amount: newOrder.totalAmount,
        };
    }
    db.orders.push(newOrder);
    saveDB(db);
};

// --- Loan Application Functions ---
export const getLoanApplications = (): LoanApplication[] => getDB().loanApplications;
export const addLoanApplication = (appData: Omit<LoanApplication, 'id' | 'date'>) => {
    const db = getDB();
    const newApp: LoanApplication = {
        ...appData,
        id: `loan_${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
    };
    db.loanApplications.push(newApp);
    saveDB(db);
};
export const updateLoanApplicationStatus = (appId: string, status: 'Approved' | 'Rejected'): LoanApplication | undefined => {
    const db = getDB();
    const appIndex = db.loanApplications.findIndex(a => a.id === appId);
    if (appIndex > -1) {
        db.loanApplications[appIndex].status = status;
        if (status === 'Approved') {
            db.loanApplications[appIndex].paymentDetails = {
                transactionId: `txn_loan_${Date.now()}`,
                paymentDate: new Date().toISOString().split('T')[0],
            };
        }
        saveDB(db);
        return db.loanApplications[appIndex];
    }
    return undefined;
};