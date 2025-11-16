import React from 'react';
import { Users, ShoppingCart, Tractor, Banknote, MapPin, FlaskConical, Warehouse } from 'lucide-react';
import { Icons } from '../icons';
import { User, LoanApplication, Product, UserRole, Module } from '../../types';
import { useAppContext } from '../../context/AppContext';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ElementType;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color }) => (
    <div className="bg-surface p-6 rounded-lg shadow-md flex items-center">
        <div className={`p-3 rounded-full mr-4`} style={{ backgroundColor: color + '1A' }}>
            <Icon className="h-6 w-6" style={{ color: color }} />
        </div>
        <div>
            <p className="text-sm text-text-secondary">{title}</p>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
        </div>
    </div>
);

const ManagementCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mt-8 bg-surface p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-text-primary mb-4">{title}</h2>
        <div className="overflow-x-auto">
            {children}
        </div>
    </div>
);

export const StatusPill: React.FC<{ status: 'Active' | 'Blocked' | 'Pending' | 'Approved' | 'Rejected' | 'Completed' | 'Failed' }> = ({ status }) => {
    const colorClasses = {
        Active: 'bg-green-100 text-green-800',
        Approved: 'bg-green-100 text-green-800',
        Completed: 'bg-green-100 text-green-800',
        Blocked: 'bg-red-100 text-red-800',
        Rejected: 'bg-red-100 text-red-800',
        Failed: 'bg-red-100 text-red-800',
        Pending: 'bg-yellow-100 text-yellow-800',
    }[status];

    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClasses}`}>{status}</span>;
};


const AdminDashboard: React.FC = () => {
    const { 
        allUsers, 
        allLoanApps, 
        allProducts, 
        setSelectedUserForDetails, 
        setActiveModule,
        updateUserStatus,
        updateLoanApplicationStatus,
        updateProductStatus
    } = useAppContext();

    const stats = [
        { title: 'Total Users', value: allUsers.length.toString(), icon: Users, color: '#3b82f6' },
        { title: 'Total Farmers', value: allUsers.filter(u => u.role === UserRole.FARMER).length.toString(), icon: Icons.Leaf, color: '#22c55e' },
        { title: 'Total Buyers', value: allUsers.filter(u => u.role === UserRole.BUYER).length.toString(), icon: ShoppingCart, color: '#a855f7' },
        { title: 'Loans Approved', value: allLoanApps.filter(l => l.status === 'Approved').length.toString(), icon: Banknote, color: '#14b8a6' },
        { title: 'Total Loans', value: allLoanApps.length.toString(), icon: Banknote, color: '#f97316' },
        { title: 'Pending Products', value: allProducts.filter(p => p.status === 'Pending').length.toString(), icon: Icons.Pending, color: '#64748b' },
        { title: 'Total Products', value: allProducts.length.toString(), icon: Tractor, color: '#f59e0b' },
        { title: 'Godown Stock (kg)', value: '15,400', icon: Warehouse, color: '#0ea5e9' },
    ];
    
    const handleViewUser = (user: User) => {
        setSelectedUserForDetails(user);
        setActiveModule(Module.USER_DETAILS);
    }
    
    const handleUserStatusToggle = (userId: string, currentStatus: 'Active' | 'Blocked') => {
        const newStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
        if (window.confirm(`Are you sure you want to set this user's status to ${newStatus}?`)) {
            updateUserStatus(userId, newStatus);
        }
    };

    return (
        <div className="p-8">
            <div className="flex items-center mb-6">
                <Icons.Admin className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-text-primary ml-3">Admin Dashboard</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map(stat => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <ManagementCard title="User Management">
                <table className="w-full text-sm text-left text-text-secondary">
                    <thead className="text-xs text-text-primary uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Role</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Registered</th>
                            <th scope="col" className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allUsers.map(user => (
                            <tr key={user.id} className="bg-surface border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">{user.name}</td>
                                <td className="px-6 py-4">{user.role}</td>
                                <td className="px-6 py-4"><StatusPill status={user.status} /></td>
                                <td className="px-6 py-4">{user.registrationDate}</td>
                                <td className="px-6 py-4 flex justify-end space-x-2">
                                    <button onClick={() => handleViewUser(user)} className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.View className="h-4 w-4" /></button>
                                    <button className="p-1 text-gray-500 hover:bg-gray-200 rounded-full" disabled><Icons.Edit className="h-4 w-4" /></button>
                                    <button onClick={() => handleUserStatusToggle(user.id, user.status)} className="p-1 text-gray-500 hover:bg-gray-200 rounded-full">
                                        <Icons.Block className={`h-4 w-4 ${user.status === 'Blocked' ? 'text-green-500' : 'text-red-500'}`} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </ManagementCard>
            
            <ManagementCard title="Recent Loan Applications">
                <table className="w-full text-sm text-left text-text-secondary">
                    <thead className="text-xs text-text-primary uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Applicant</th>
                            <th scope="col" className="px-6 py-3">Amount</th>
                            <th scope="col" className="px-6 py-3">Type</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allLoanApps.slice(0, 5).map(app => (
                            <tr key={app.id} className="bg-surface border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">{app.userName}</td>
                                <td className="px-6 py-4">₹{app.amount.toLocaleString()}</td>
                                <td className="px-6 py-4">{app.type}</td>
                                <td className="px-6 py-4"><StatusPill status={app.status} /></td>
                                <td className="px-6 py-4 flex justify-end space-x-2">
                                    <button className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.View className="h-4 w-4" /></button>
                                     {app.status === 'Pending' && (
                                        <>
                                            <button onClick={() => updateLoanApplicationStatus(app.id, 'Approved')} className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.Approve className="h-4 w-4 text-green-500" /></button>
                                            <button onClick={() => updateLoanApplicationStatus(app.id, 'Rejected')} className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.Reject className="h-4 w-4 text-red-500" /></button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </ManagementCard>
            
            <ManagementCard title="Marketplace Pending Approvals">
                <table className="w-full text-sm text-left text-text-secondary">
                    <thead className="text-xs text-text-primary uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Product</th>
                            <th scope="col" className="px-6 py-3">Farmer</th>
                            <th scope="col" className="px-6 py-3">Price</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allProducts.filter(p => p.status === 'Pending').map(product => (
                            <tr key={product.id} className="bg-surface border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">{product.name}</td>
                                <td className="px-6 py-4">{product.farmerName}</td>
                                <td className="px-6 py-4">₹{product.pricePerKg.toFixed(2)}/kg</td>
                                <td className="px-6 py-4"><StatusPill status={product.status!} /></td>
                                <td className="px-6 py-4 flex justify-end space-x-2">
                                    <button className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.View className="h-4 w-4" /></button>
                                    <button onClick={() => updateProductStatus(product.id, 'Approved')} className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.Approve className="h-4 w-4 text-green-500" /></button>
                                    <button onClick={() => updateProductStatus(product.id, 'Rejected')} className="p-1 text-gray-500 hover:bg-gray-200 rounded-full"><Icons.Reject className="h-4 w-4 text-red-500" /></button>
                                </td>
                            </tr>
                        ))}
                         {allProducts.filter(p => p.status === 'Pending').length === 0 && (
                            <tr><td colSpan={5} className="text-center py-4 text-text-secondary">No pending approvals.</td></tr>
                        )}
                    </tbody>
                </table>
            </ManagementCard>

            <ManagementCard title="Analytics">
                 <p className="text-text-secondary text-center py-10">Analytics charts coming soon...</p>
            </ManagementCard>
        </div>
    );
};

export default AdminDashboard;