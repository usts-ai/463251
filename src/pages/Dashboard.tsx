import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import InfoCard from '../components/dashboard/InfoCard';
import ChartCard from '../components/dashboard/ChartCard';
import PrinterStatusCard from '../components/dashboard/PrinterStatusCard';
import RecentJobsList from '../components/dashboard/RecentJobsList';
import PrinterSettings from '../components/dashboard/PrinterSettings';
import SystemStats from '../components/dashboard/SystemStats';

import {
  FiPrinter,
  FiClock,
  FiCheckCircle,
  FiAlertCircle
} from 'react-icons/fi';

import {
  printerStatus,
  printerSettings,
  recentJobs,
  systemStats,
  resourceUsageData,
  printingTimelineData,
  plateTypeData,
  errorTypes
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={
          activeItem === 'dashboard' ? 'Tableau de Bord' :
          activeItem === 'printer' ? 'Gestion Imprimante' :
          activeItem === 'stats' ? 'Statistiques' :
          activeItem === 'settings' ? 'Paramètres' : 'Aide'
        } />
        
        <main className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 md:p-6">
          {activeItem === 'dashboard' && (
            <div className="space-y-6">
              {/* Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <InfoCard
                  title="État Imprimante"
                  value={
                    printerStatus.status === 'online' ? 'En ligne' :
                    printerStatus.status === 'offline' ? 'Hors ligne' :
                    printerStatus.status === 'printing' ? 'Impression' : 'Erreur'
                  }
                  icon={<FiPrinter size={20} />}
                  color={
                    printerStatus.status === 'online' ? 'green' :
                    printerStatus.status === 'offline' ? 'purple' :
                    printerStatus.status === 'printing' ? 'blue' : 'red'
                  }
                />
                
                <InfoCard
                  title="Tâches en Attente"
                  value={printerStatus.jobsPending}
                  icon={<FiClock size={20} />}
                  color="blue"
                />
                
                <InfoCard
                  title="Tâches Terminées"
                  value={printerStatus.jobsCompleted}
                  icon={<FiCheckCircle size={20} />}
                  color="green"
                  percentage={15}
                  trend="up"
                />
                
                <InfoCard
                  title="Dernière Impression"
                  value={new Date(printerStatus.lastPrintTime).toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                  icon={<FiPrinter size={20} />}
                  color="purple"
                />
              </div>
              
              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Chart */}
                  <ChartCard 
                    title="Activité d'Impression (7 derniers jours)" 
                    type="area" 
                    data={printingTimelineData}
                    colors={['#3b82f6', '#ef4444']}
                  />
                  
                  {/* Recent Jobs Table */}
                  <RecentJobsList jobs={recentJobs} />
                </div>
                
                {/* Right Column */}
                <div className="space-y-6">
                  {/* Printer Status */}
                  <PrinterStatusCard printerStatus={printerStatus} />
                  
                  {/* Plate Types Chart */}
                  <ChartCard 
                    title="Types de Plaques" 
                    type="pie" 
                    data={plateTypeData}
                    colors={['#3b82f6', '#8b5cf6', '#f59e0b']}
                  />
                </div>
              </div>
              
              {/* System Stats & Settings Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SystemStats stats={systemStats} />
                <PrinterSettings settings={printerSettings} />
              </div>
              
              {/* Error Types Chart */}
              <div className="grid grid-cols-1">
                <ChartCard 
                  title="Types d'Erreurs" 
                  type="bar" 
                  data={errorTypes}
                  colors={['#ef4444', '#f59e0b', '#3b82f6', '#ec4899']}
                />
              </div>
              
              {/* Footer */}
              <motion.footer 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400"
              >
                <p>&copy; 2025 TSC (Thermal Smart Control) - Logiciel de contrôle d'imprimante thermique</p>
                <p className="mt-1">Version 2.3.1</p>
              </motion.footer>
            </div>
          )}
          
          {activeItem === 'printer' && (
            <div className="flex flex-col items-center justify-center h-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center max-w-md"
              >
                <FiPrinter className="mx-auto text-6xl mb-4 text-blue-600" />
                <h2 className="text-2xl font-bold mb-2">Module Imprimante</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Cette section vous permet de gérer les paramètres avancés de l'imprimante et de contrôler les tâches d'impression.
                </p>
                <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
                  Accéder aux options avancées
                </button>
              </motion.div>
            </div>
          )}
          
          {activeItem === 'stats' && (
            <div className="flex flex-col items-center justify-center h-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center max-w-md"
              >
                <FiAlertCircle className="mx-auto text-6xl mb-4 text-yellow-500" />
                <h2 className="text-2xl font-bold mb-2">Module Statistiques</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Cette fonctionnalité sera disponible dans la prochaine mise à jour du logiciel.
                </p>
                <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg">
                  <FiClock className="mr-2" />
                  Bientôt disponible
                </div>
              </motion.div>
            </div>
          )}
          
          {(activeItem === 'settings' || activeItem === 'help') && (
            <div className="flex flex-col items-center justify-center h-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center max-w-md"
              >
                <FiAlertCircle className="mx-auto text-6xl mb-4 text-blue-500" />
                <h2 className="text-2xl font-bold mb-2">
                  Module {activeItem === 'settings' ? 'Paramètres' : 'Aide'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Cette section est en cours de développement et sera disponible prochainement.
                </p>
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-lg">
                  <FiClock className="mr-2" />
                  En développement
                </div>
              </motion.div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
