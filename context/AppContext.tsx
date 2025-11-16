import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { UserRole, Module, User, Product, LoanApplication, Order } from '../types';
import * as db from '../services/database';

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password?: string, role?: UserRole) => boolean;
  activeModule: Module;
  setActiveModule: (module: Module) => void;
  
  // Data for the app
  allUsers: User[];
  allProducts: Product[];
  allLoanApps: LoanApplication[];
  allOrders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'date'>) => void;
  createLoanApplication: (app: Omit<LoanApplication, 'id' | 'date'>) => void;

  // Data update functions
  updateUser: (user: User) => void;
  updateUserStatus: (userId: string, status: 'Active' | 'Blocked') => void;
  updateProductStatus: (productId: string, status: 'Approved' | 'Rejected') => void;
  updateLoanApplicationStatus: (appId: string, status: 'Approved' | 'Rejected') => void;

  // For admin viewing user details
  selectedUserForDetails: User | null;
  setSelectedUserForDetails: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeModule, setActiveModule] = useState<Module>(Module.DASHBOARD);
  
  // App-wide data state
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [allLoanApps, setAllLoanApps] = useState<LoanApplication[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [selectedUserForDetails, setSelectedUserForDetails] = useState<User | null>(null);

  useEffect(() => {
    // Initialize DB and load all data on app start
    db.initializeDB();
    setAllUsers(db.getUsers());
    setAllProducts(db.getProducts());
    setAllLoanApps(db.getLoanApplications());
    setAllOrders(db.getOrders());
  }, []);
  
  const refreshData = () => {
    setAllUsers(db.getUsers());
    setAllProducts(db.getProducts());
    setAllLoanApps(db.getLoanApplications());
    setAllOrders(db.getOrders());
  };


  const login = (email: string, password?: string): boolean => {
    const foundUser = db.getUserByEmail(email);
    // In a real app, you'd check a hashed password. Here we simulate.
    if (foundUser && foundUser.password === password) {
      setUser(foundUser);
      setIsAuthenticated(true);
      setActiveModule(foundUser.role === UserRole.ADMIN ? Module.ADMIN_PANEL : Module.DASHBOARD);
      return true;
    }
    // Demo logic for passwordless login from previous version
    if (email.toLowerCase() === 'admin@example.com' && foundUser?.password === password) {
        setUser(foundUser);
        setIsAuthenticated(true);
        setActiveModule(Module.ADMIN_PANEL);
        return true;
    } else if (email.toLowerCase() === 'ramesh@example.com' && foundUser?.password === password) {
        setUser(foundUser);
        setIsAuthenticated(true);
        setActiveModule(Module.DASHBOARD);
        return true;
    }
    return false;
  };

  const register = (name: string, email: string, password = 'password123', role = UserRole.FARMER): boolean => {
    if (db.getUserByEmail(email)) {
      // The component will now handle displaying the error message.
      return false;
    }
    db.addUser({ name, email, password, role });
    setAllUsers(db.getUsers()); // Update state
    // Registration no longer logs the user in automatically.
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setActiveModule(Module.DASHBOARD);
  };

  const createOrder = (order: Omit<Order, 'id' | 'date'>) => {
    db.addOrder(order);
    setAllOrders(db.getOrders()); // Refresh orders
  };

  const createLoanApplication = (app: Omit<LoanApplication, 'id' | 'date'>) => {
    db.addLoanApplication(app);
    setAllLoanApps(db.getLoanApplications()); // Refresh loans
  };

  const updateUser = (updatedUser: User) => {
    const result = db.updateUser(updatedUser);
    if (result) {
        if (user?.id === result.id) {
            setUser(result); // Update current user state if they are editing their own profile
        }
        refreshData();
    }
  };

  const updateUserStatus = (userId: string, status: 'Active' | 'Blocked') => {
    db.updateUserStatus(userId, status);
    refreshData();
  };

  const updateProductStatus = (productId: string, status: 'Approved' | 'Rejected') => {
    db.updateProductStatus(productId, status);
    refreshData();
  };

  const updateLoanApplicationStatus = (appId: string, status: 'Approved' | 'Rejected') => {
    db.updateLoanApplicationStatus(appId, status);
    refreshData();
  };


  return (
    <AppContext.Provider value={{ 
        user, isAuthenticated, login, logout, register, activeModule, setActiveModule,
        allUsers, allProducts, allLoanApps, allOrders, createOrder, createLoanApplication,
        updateUser, updateUserStatus, updateProductStatus, updateLoanApplicationStatus,
        selectedUserForDetails, setSelectedUserForDetails
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
