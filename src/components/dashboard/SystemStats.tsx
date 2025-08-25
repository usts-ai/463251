import React from 'react';
import { motion } from 'framer-motion';
import { SystemStats as SystemStatsType } from '../../types';
import { FiCpu, FiHardDrive, FiClock, FiDownload } from 'react-icons/fi';

interface SystemStatsProps {
  stats: SystemStatsType;
}

const SystemStats: React.FC<SystemStatsProps> = ({ stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border border-gray-100 dark:border-gray-700"
    >
      <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Informations Système</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* CPU Usage */}
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            <FiCpu size={20} />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Utilisation CPU</h4>
            <div className="mt-1.5 mb-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">{stats.cpuUsage}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.cpuUsage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    stats.cpuUsage > 80 ? 'bg-red-500' : 
                    stats.cpuUsage > 50 ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Memory Usage */}
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M7 4a1 1 0 00-1 1v1h5v4h1a1 1 0 001-1v-1h.5a.5.5 0 000-1H13V6h1.5a.5.5 0 000-1H13V4a1 1 0 00-1-1H7zM5 6V5a3 3 0 013-3h5a3 3 0 013 3v1h2a1 1 0 011 1v3.5a.5.5 0 01-.5.5H18v7a1 1 0 01-1 1H3a1 1 0 01-1-1v-7h-.5a.5.5 0 01-.5-.5V7a1 1 0 011-1h2zm1.5 2.5a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1zm3 0a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Utilisation Mémoire</h4>
            <div className="mt-1.5 mb-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">{stats.memoryUsage}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.memoryUsage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    stats.memoryUsage > 80 ? 'bg-red-500' : 
                    stats.memoryUsage > 50 ? 'bg-yellow-500' : 'bg-purple-500'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Storage Usage */}
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
            <FiHardDrive size={20} />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Espace Disque</h4>
            <div className="mt-1.5 mb-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">{stats.storageUsage}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.storageUsage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    stats.storageUsage > 80 ? 'bg-red-500' : 
                    stats.storageUsage > 50 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Uptime */}
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">
            <FiClock size={20} />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Temps d'Activité</h4>
            <p className="text-base font-semibold text-gray-800 dark:text-white mt-1">{stats.uptime}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Firmware</p>
            <div className="flex items-center mt-1 gap-2">
              <span className="text-base font-medium text-gray-800 dark:text-white">{stats.firmwareVersion}</span>
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                À jour
              </span>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium"
          >
            <FiDownload size={16} />
            <span>Vérifier les mises à jour</span>
          </motion.button>
        </div>
        
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          Dernière mise à jour: {new Intl.DateTimeFormat('fr-FR', {
            dateStyle: 'medium',
            timeStyle: 'short'
          }).format(new Date(stats.lastUpdate))}
        </p>
      </div>
    </motion.div>
  );
};

export default SystemStats;
