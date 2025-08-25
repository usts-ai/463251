import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertTriangle } from 'react-icons/fi';
import { PrinterStatus } from '../../types';

interface PrinterStatusCardProps {
  printerStatus: PrinterStatus;
}

const PrinterStatusCard: React.FC<PrinterStatusCardProps> = ({ printerStatus }) => {
  const getStatusColor = () => {
    switch (printerStatus.status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-gray-500';
      case 'error': return 'bg-red-500';
      case 'printing': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    switch (printerStatus.status) {
      case 'online': return 'En ligne';
      case 'offline': return 'Hors ligne';
      case 'error': return 'Erreur';
      case 'printing': return 'Impression en cours';
      default: return 'Inconnu';
    }
  };

  const getFormattedTime = () => {
    if (!printerStatus.lastPrintTime) return 'Jamais';
    
    const date = new Date(printerStatus.lastPrintTime);
    return new Intl.DateTimeFormat('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-800 dark:text-white">État de l'Imprimante</h3>
        <div className="flex items-center gap-2">
          <span className={`inline-block w-3 h-3 rounded-full ${getStatusColor()}`}></span>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{getStatusText()}</span>
        </div>
      </div>

      <div className="space-y-5">
        {/* Paper and Ribbon levels */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600 dark:text-gray-400">Niveau de papier</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{printerStatus.paperLevel}%</span>
            </div>
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${printerStatus.paperLevel}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  printerStatus.paperLevel > 50 ? 'bg-green-500' : 
                  printerStatus.paperLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              />
            </div>
            {printerStatus.paperLevel < 20 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center mt-1 text-red-600 text-xs"
              >
                <FiAlertTriangle className="mr-1" />
                <span>Niveau critique, veuillez recharger</span>
              </motion.div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600 dark:text-gray-400">Niveau de ruban</span>
              <span className="text-sm font-medium text-gray-800 dark:text-white">{printerStatus.ribbonLevel}%</span>
            </div>
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${printerStatus.ribbonLevel}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  printerStatus.ribbonLevel > 50 ? 'bg-blue-500' : 
                  printerStatus.ribbonLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-100 dark:border-gray-700">
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400 block">Impressions terminées</span>
            <span className="text-xl font-semibold text-gray-800 dark:text-white block mt-1">
              {printerStatus.jobsCompleted}
            </span>
          </div>
          
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400 block">En attente</span>
            <span className="text-xl font-semibold text-gray-800 dark:text-white block mt-1">
              {printerStatus.jobsPending}
            </span>
          </div>
          
          <div className="col-span-2">
            <span className="text-sm text-gray-600 dark:text-gray-400 block">Dernière impression</span>
            <span className="text-lg font-semibold text-gray-800 dark:text-white block mt-1">
              {getFormattedTime()}
            </span>
          </div>
        </div>

        {/* Error message if any */}
        {printerStatus.errorMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-800 dark:text-red-300 mt-3"
          >
            <div className="flex items-start">
              <FiAlertTriangle className="mt-0.5 mr-2 flex-shrink-0" />
              <span>{printerStatus.errorMessage}</span>
            </div>
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-2.5 px-4 mt-2 rounded-lg font-medium text-white ${
            printerStatus.status === 'online' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-500 hover:bg-gray-600'
          }`}
          disabled={printerStatus.status !== 'online'}
        >
          {printerStatus.status === 'printing' ? 'Annuler l\'impression' : 'Démarrer une impression'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PrinterStatusCard;
