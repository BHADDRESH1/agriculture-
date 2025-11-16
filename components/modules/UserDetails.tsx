
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Icons } from '../icons';
import { Module } from '../../types';
import { StatusPill } from './AdminDashboard';
import TransactionHistory from '../TransactionHistory';

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div>
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="font-semibold text-text-primary">{value}</p>
    </div>
);

const UserDetails: React.FC = () => {
    const { selectedUserForDetails: user, allOrders, allLoanApps, setActiveModule } = useAppContext();

    if (!user) {
        return (
            <div className="p-8 text-center">
                <p className="text-text-secondary">No user selected.</p>
                <button onClick={() => setActiveModule(Module.ADMIN_PANEL)} className="mt-4 text-primary font-semibold">
                    Back to Admin Dashboard
                </button>
            </div>
        );
    }
    
    const userOrders = allOrders.filter(o => o.buyerId === user.id);
    const userLoanApps = allLoanApps.filter(l => l.userId === user.id);

    return (
        <div className="p-8">
            <div className="flex items-center mb-6">
                 <button onClick={() => setActiveModule(Module.ADMIN_PANEL)} className="mr-4 p-2 hover:bg-gray-200 rounded-full">
                    <Icons.ChevronLeft className="h-6 w-6 text-text-secondary" />
                </button>
                <Icons.User className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-text-primary ml-3">User Details</h1>
            </div>

            <div className="max-w-6xl mx-auto space-y-8">
                {/* User Info Card */}
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold text-text-primary mb-4">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <DetailItem label="Full Name" value={user.name} />
                        <DetailItem label="Email Address" value={user.email} />
                        <DetailItem label="Role" value={user.role} />
                        <DetailItem label="Member Since" value={user.registrationDate} />
                    </div>
                </div>

                {/* Payment & Transaction History Card */}
                <TransactionHistory userId={user.id} title="Payment Details" />

                {/* Orders Card */}
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                        <Icons.Marketplace className="h-6 w-6 text-primary mr-2" />
                        <h2 className="text-xl font-bold text-text-primary">Order History</h2>
                    </div>
                    {userOrders.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="text-left text-xs text-text-secondary uppercase">
                                    <tr>
                                        <th className="p-2">Order ID</th>
                                        <th className="p-2">Date</th>
                                        <th className="p-2">Items</th>
                                        <th className="p-2">Amount</th>
                                        <th className="p-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {userOrders.map(order => (
                                        <tr key={order.id} className="border-b">
                                            <td className="p-2 font-mono text-xs">{order.id.substring(0,8)}...</td>
                                            <td className="p-2">{order.date}</td>
                                            <td className="p-2">{order.items.map(i => i.name).join(', ')}</td>
                                            <td className="p-2 font-semibold">${order.totalAmount.toFixed(2)}</td>
                                            <td className="p-2"><StatusPill status={order.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-text-secondary text-center py-5">This user has not placed any orders.</p>
                    )}
                </div>

                {/* Loan Applications Card */}
                <div className="bg-surface p-6 rounded-lg shadow-md">
                     <div className="flex items-center mb-4">
                        <Icons.Loan className="h-6 w-6 text-primary mr-2" />
                        <h2 className="text-xl font-bold text-text-primary">Loan Applications</h2>
                    </div>
                     {userLoanApps.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="text-left text-xs text-text-secondary uppercase">
                                    <tr>
                                        <th className="p-2">Application ID</th>
                                        <th className="p-2">Date</th>
                                        <th className="p-2">Provider</th>
                                        <th className="p-2">Type</th>
                                        <th className="p-2">Amount</th>
                                        <th className="p-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {userLoanApps.map(app => (
                                        <tr key={app.id} className="border-b">
                                            <td className="p-2 font-mono text-xs">{app.id.substring(0,8)}...</td>
                                            <td className="p-2">{app.date}</td>
                                            <td className="p-2">{app.provider}</td>
                                            <td className="p-2">{app.type}</td>
                                            <td className="p-2 font-semibold">₹{app.amount.toLocaleString()}</td>
                                            <td className="p-2"><StatusPill status={app.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-text-secondary text-center py-5">This user has not applied for any loans.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDetails;