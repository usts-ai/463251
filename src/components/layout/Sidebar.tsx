import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, FiPrinter, FiSettings, FiBarChart2, 
  FiHelpCircle, FiLogOut, FiMenu, FiX 
} from 'react-icons/fi';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => {
  return (
    <motion.li
      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all mb-2 ${
        active ? 'bg-blue-700 text-white' : 'hover:bg-blue-700/10 text-gray-300 hover:text-white'
      }`}
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </motion.li>
  );
};

interface SidebarProps {
  activeItem: string;
  setActiveItem: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, setActiveItem }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navItems = [
    { icon: <FiHome />, label: 'Tableau de bord', id: 'dashboard' },
    { icon: <FiPrinter />, label: 'Imprimante', id: 'printer' },
    { icon: <FiBarChart2 />, label: 'Statistiques', id: 'stats' },
    { icon: <FiSettings />, label: 'Paramètres', id: 'settings' },
    { icon: <FiHelpCircle />, label: 'Aide', id: 'help' },
  ];

  const handleNavClick = (itemId: string) => {
    setActiveItem(itemId);
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  // Desktop sidebar
  const sidebarContent = (
    <>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {!isCollapsed && (
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-bold text-xl text-white"
              >
                TSC <span className="text-blue-400">Control</span>
              </motion.h1>
            )}
            <button 
              onClick={toggleSidebar}
              className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-blue-800/50 lg:block hidden"
            >
              {isCollapsed ? <FiMenu /> : <FiX />}
            </button>
            <button 
              onClick={toggleMobileMenu}
              className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-blue-800/50 lg:hidden block"
            >
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="px-3 py-2 flex-1 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <ul>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={!isCollapsed ? item.label : ''}
              active={activeItem === item.id}
              onClick={() => handleNavClick(item.id)}
            />
          ))}
        </ul>
      </motion.div>

      <motion.div 
        className="p-4 mt-auto border-t border-blue-800/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <NavItem
          icon={<FiLogOut />}
          label={!isCollapsed ? 'Déconnexion' : ''}
          onClick={() => {}}
        />
      </motion.div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={{ width: 250 }}
        animate={{ width: isCollapsed ? 80 : 250 }}
        transition={{ duration: 0.3 }}
        className={`bg-gray-900 text-white h-screen sticky top-0 hidden lg:flex flex-col z-20`}
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Menu Overlay */}
      <div className="lg:hidden">
        <button
          onClick={toggleMobileMenu}
          className="fixed top-4 left-4 z-30 bg-gray-900 text-white p-2 rounded-md"
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Mobile Sidebar */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: isMobileMenuOpen ? 0 : '-100%' }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 w-64 h-full bg-gray-900 text-white z-50 flex flex-col"
        >
          {sidebarContent}
        </motion.div>

        {/* Backdrop */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={toggleMobileMenu}
          />
        )}
      </div>
    </>
  );
};

export default Sidebar;
