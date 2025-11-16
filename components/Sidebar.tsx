import React from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole, Module } from '../types';
import { Icons } from './icons';

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

interface NavItem {
    module: Module;
    icon: React.ElementType;
    roles: UserRole[];
}

const navItems: NavItem[] = [
    { module: Module.DASHBOARD, icon: Icons.Dashboard, roles: [UserRole.FARMER, UserRole.BUYER, UserRole.LANDOWNER, UserRole.MACHINERY_OWNER, UserRole.ADMIN] },
    { module: Module.MARKETPLACE, icon: Icons.Marketplace, roles: [UserRole.FARMER, UserRole.BUYER] },
    { module: Module.LAND_LEASING, icon: Icons.Land, roles: [UserRole.FARMER, UserRole.LANDOWNER] },
    { module: Module.MACHINERY_RENTAL, icon: Icons.Machinery, roles: [UserRole.FARMER, UserRole.MACHINERY_OWNER] },
    { module: Module.SOIL_TESTING, icon: Icons.SoilTest, roles: [UserRole.FARMER, UserRole.SOIL_TECHNICIAN] },
    { module: Module.LOAN_FINANCE, icon: Icons.Loan, roles: [UserRole.FARMER, UserRole.LOAN_PROVIDER] },
    { module: Module.GODOWN_STORAGE, icon: Icons.Warehouse, roles: [UserRole.FARMER] },
    { module: Module.ADMIN_PANEL, icon: Icons.Admin, roles: [UserRole.ADMIN] },
];

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
    // FIX: Destructure `user` instead of `userRole`.
    const { user, activeModule, setActiveModule, logout } = useAppContext();

    const handleLogout = () => {
        logout();
    };

    // FIX: Use `user.role` to determine available nav items.
    const availableNavItems = navItems.filter(item => user?.role && item.roles.includes(user.role));
    
    return (
        <>
            <div className={`fixed inset-0 z-20 bg-black opacity-50 transition-opacity lg:hidden ${open ? 'block' : 'hidden'}`} onClick={() => setOpen(false)}></div>
            <div className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-gray-900 text-white transition-transform duration-300 lg:static lg:inset-0 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
                <div className="flex items-center justify-center mt-8">
                    <div className="flex items-center">
                        <Icons.Leaf className="h-8 w-8 text-primary" />
                        <span className="ml-2 text-2xl font-semibold">KrishiSahay</span>
                    </div>
                </div>
                <nav className="mt-10 flex-1 flex flex-col justify-between h-[calc(100%-10rem)]">
                    <div>
                        {availableNavItems.map(({ module, icon: Icon }) => (
                            <button
                                key={module}
                                onClick={() => setActiveModule(module)}
                                className={`w-full flex items-center mt-4 py-2 px-6 text-left transition-colors duration-200 ${
                                activeModule === module
                                    ? 'bg-gray-700 text-gray-100'
                                    : 'text-gray-400 hover:bg-gray-700 hover:text-gray-100'
                                }`}
                            >
                                <Icon className="h-5 w-5" />
                                <span className="mx-3">{module}</span>
                            </button>
                        ))}
                    </div>
                    <div>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center mt-4 py-2 px-6 text-left text-gray-400 hover:bg-gray-700 hover:text-gray-100"
                        >
                            <Icons.Logout className="h-5 w-5" />
                            <span className="mx-3">Logout</span>
                        </button>
                    </div>
                </nav>
            </div>
        </>
    );
};

export default Sidebar;