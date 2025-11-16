
export enum UserRole {
  FARMER = 'Farmer',
  BUYER = 'Buyer',
  LANDOWNER = 'Landowner',
  MACHINERY_OWNER = 'Machinery Owner',
  ADMIN = 'Admin',
  SOIL_TECHNICIAN = 'Soil Technician',
  LOAN_PROVIDER = 'Loan Provider',
  DELIVERY_PARTNER = 'Delivery Partner',
}

export enum Module {
  DASHBOARD = 'Dashboard',
  MARKETPLACE = 'Marketplace',
  LAND_LEASING = 'Land Leasing',
  MACHINERY_RENTAL = 'Machinery Rental',
  SOIL_TESTING = 'Soil Testing',
  LOAN_FINANCE = 'Loan & Finance',
  GODOWN_STORAGE = 'Godown Storage',
  ADMIN_PANEL = 'Admin Panel',
  PROFILE = 'Profile',
  USER_DETAILS = 'User Details',
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Made optional for security/display purposes
  role: UserRole;
  status: 'Active' | 'Blocked';
  registrationDate: string;
}

export interface Product {
  id: string;
  name:string;
  farmerId: string;
  farmerName: string;
  location: string;
  pricePerKg: number;
  stockKg: number;
  imageUrl: string;
  // FIX: Added 'Rejected' to the possible statuses for a product to match its usage in `updateProductStatus`.
  status?: 'Pending' | 'Approved' | 'Rejected';
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  totalAmount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
  paymentDetails?: {
    transactionId: string;
    paymentDate: string;
    amount: number;
  };
}

export interface LandListing {
  id: string;
  ownerId: string;
  ownerName: string;
  location: string;
  areaAcres: number;
  soilType: string;
  pricePerYear: number;
  imageUrl: string;
}

export interface Machinery {
  id: string;
  ownerId: string;
  ownerName: string;
  type: string;
  model: string;
  ratePerHour: number;
  location: string;
  imageUrl: string;
}

export interface LoanOption {
  id: string;
  provider: string;
  type: string;
  interestRate: number;
  maxAmount: number;
  termMonths: number;
}

export interface LoanApplication {
  id: string;
  userId: string;
  userName: string;
  provider: string;
  type: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  date: string;
  paymentDetails?: {
    transactionId: string;
    paymentDate: string;
  };
}


export interface SoilTestResult {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  recommendation: string;
  suitableCrops: string[];
}

export interface AdvancedSoilTestResult extends SoilTestResult {
  detailedAnalysis: string;
  longTermStrategy: string;
  cropRecommendations: {
    crop: string;
    reasoning: string;
  }[];
}

export interface GodownStock {
  id: string;
  productId: string;
  productName: string;
  quantityKg: number;
  storageDate: string;
  rackLocation: string;
  farmerId: string;
  farmerName: string;
}