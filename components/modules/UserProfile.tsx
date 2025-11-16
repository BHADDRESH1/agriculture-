
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Icons } from '../icons';
import { UserRole } from '../../types';
import TransactionHistory from '../TransactionHistory';

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div>
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="font-semibold text-text-primary">{value}</p>
    </div>
);

const UserProfile: React.FC = () => {
    const { user, allOrders, allProducts, updateUser } = useAppContext();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');

    if (!user) {
        return <div className="p-8 text-center text-text-secondary">User not found.</div>;
    }

    const handleSave = () => {
        updateUser({ ...user, name, email });
        setIsEditing(false);
        alert('Profile updated successfully!');
    }
    
    const canHaveListings = [UserRole.FARMER, UserRole.LANDOWNER, UserRole.MACHINERY_OWNER].includes(user.role);
    const myOrders = allOrders.filter(o => o.buyerId === user.id);
    const myListings = allProducts.filter(p => p.farmerId === user.id);

    return (
        <div className="p-8">
            <div className="flex items-center mb-6">
                <Icons.User className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-text-primary ml-3">My Profile</h1>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <div className="flex justify-between items-start">
                        <h2 className="text-xl font-bold text-text-primary mb-4">Personal Information</h2>
                        {!isEditing ? (
                            <button onClick={() => setIsEditing(true)} className="flex items-center text-sm font-semibold text-primary hover:text-primary-dark">
                                <Icons.Edit className="h-4 w-4 mr-1" /> Edit Profile
                            </button>
                        ) : (
                            <div className="flex space-x-2">
                                <button onClick={() => setIsEditing(false)} className="text-sm font-semibold text-text-secondary hover:text-text-primary">Cancel</button>
                                <button onClick={handleSave} className="text-sm font-semibold bg-primary text-white py-1 px-3 rounded-lg hover:bg-primary-dark">Save Changes</button>
                            </div>
                        )}
                    </div>
                    {!isEditing ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DetailItem label="Full Name" value={user.name} />
                            <DetailItem label="Email Address" value={user.email} />
                            <DetailItem label="Role" value={user.role} />
                            <DetailItem label="Member Since" value={user.registrationDate} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-text-secondary">Full Name</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary">Email Address</label>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                            </div>
                        </div>
                    )}
                </div>

                <TransactionHistory userId={user.id} title="Payment Details" />

                 {user.role === UserRole.BUYER && (
                    <div className="bg-surface p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-text-primary mb-4">My Orders</h2>
                        {myOrders.length > 0 ? (
                             <ul className="space-y-2">
                                {myOrders.map(order => (
                                    <li key={order.id} className="flex justify-between items-center p-2 border-b">
                                        <div>
                                            <p className="font-semibold">{order.items.map(i => i.name).join(', ')}</p>
                                            <p className="text-sm text-text-secondary">Order ID: {order.id}</p>
                                        </div>
                                        <p className="font-semibold text-primary">${order.totalAmount.toFixed(2)}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-text-secondary text-center py-5">No orders found.</p>
                        )}
                    </div>
                )}
                
                {canHaveListings && (
                    <div className="bg-surface p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-text-primary mb-4">My Listings</h2>
                         {myListings.length > 0 ? (
                             <ul className="space-y-2">
                                {myListings.map(item => (
                                    <li key={item.id} className="flex justify-between items-center p-2 border-b">
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-sm text-text-secondary">{item.status}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                           <p className="text-text-secondary text-center py-5">No listings found.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserProfile;
