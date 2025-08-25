import React from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiSearch, FiUser } from 'react-icons/fi';
import { notifications } from '../../data/mockData';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const [showNotifications, setShowNotifications] = React.useState(false);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 px-6 py-4 shadow-sm border-b border-gray-200 dark:border-gray-700 flex justify-between items-center sticky top-0 z-10"
    >
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{title}</h1>
      
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Rechercher..."
            className="pl-10 pr-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 w-64"
          />
          <FiSearch className="absolute left-3.5 top-3 text-gray-400" />
        </div>
        
        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleNotifications}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 relative"
          >
            <FiBell size={20} />
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs rounded-full">
              {notifications.length}
            </span>
          </motion.button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-md shadow-lg overflow-hidden z-50"
            >
              <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    whileHover={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
                    className="p-3 border-b border-gray-200 dark:border-gray-700 flex items-start gap-3 cursor-pointer"
                  >
                    <div className={`
                      w-2.5 h-2.5 rounded-full mt-1.5
                      ${notification.type === 'success' ? 'bg-green-500' : ''}
                      ${notification.type === 'warning' ? 'bg-yellow-500' : ''}
                      ${notification.type === 'error' ? 'bg-red-500' : ''}
                      ${notification.type === 'info' ? 'bg-blue-500' : ''}
                    `} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-800 dark:text-gray-200">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {notification.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="p-2 text-center border-t border-gray-200 dark:border-gray-700">
                <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  Voir toutes les notifications
                </button>
              </div>
            </motion.div>
          )}
        </div>
        
        {/* User */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white">
            <FiUser size={18} />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-800 dark:text-white">Admin</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Administrateur</p>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
