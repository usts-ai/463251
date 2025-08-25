import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PrinterSettings as PrinterSettingsType } from '../../types';

interface PrinterSettingsProps {
  settings: PrinterSettingsType;
}

const PrinterSettings: React.FC<PrinterSettingsProps> = ({ settings: initialSettings }) => {
  const [settings, setSettings] = useState<PrinterSettingsType>(initialSettings);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleSave = () => {
    setIsEditing(false);
    // Ici, on simulerait une sauvegarde vers l'API
  };

  const handleCancel = () => {
    setSettings(initialSettings);
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border border-gray-100 dark:border-gray-700"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-medium text-gray-800 dark:text-white">Paramètres d'Impression</h3>
        
        {!isEditing ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsEditing(true)}
            className="px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 text-sm font-medium"
          >
            Modifier
          </motion.button>
        ) : (
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCancel}
              className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm font-medium"
            >
              Annuler
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm font-medium"
            >
              Enregistrer
            </motion.button>
          </div>
        )}
      </div>

      <div className="space-y-5">
        {/* Résolution */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Résolution
          </label>
          {isEditing ? (
            <select
              value={settings.resolution}
              onChange={(e) => setSettings({ ...settings, resolution: e.target.value })}
              className="w-full p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="200dpi">200 DPI</option>
              <option value="300dpi">300 DPI</option>
              <option value="600dpi">600 DPI</option>
              <option value="1200dpi">1200 DPI</option>
            </select>
          ) : (
            <div className="p-2.5 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white">
              {settings.resolution}
            </div>
          )}
        </div>

        {/* Darkness */}
        <div>
          <div className="flex justify-between mb-1">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Intensité
            </label>
            <span className="text-sm text-gray-600 dark:text-gray-400">{settings.darkness}/10</span>
          </div>
          {isEditing ? (
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={settings.darkness}
              onChange={(e) => setSettings({ ...settings, darkness: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-600"
            />
          ) : (
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full bg-blue-600" 
                style={{ width: `${(settings.darkness / 10) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Speed */}
        <div>
          <div className="flex justify-between mb-1">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Vitesse
            </label>
            <span className="text-sm text-gray-600 dark:text-gray-400">{settings.speed} mm/s</span>
          </div>
          {isEditing ? (
            <input
              type="range"
              min="50"
              max="300"
              step="10"
              value={settings.speed}
              onChange={(e) => setSettings({ ...settings, speed: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-600"
            />
          ) : (
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full bg-green-600" 
                style={{ width: `${(settings.speed / 300) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Auto Calibration */}
        <div className="flex justify-between items-center pt-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Calibration automatique
          </label>
          {isEditing ? (
            <div 
              onClick={() => setSettings({ ...settings, autoCalibration: !settings.autoCalibration })}
              className={`w-11 h-6 rounded-full relative cursor-pointer ${
                settings.autoCalibration ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <div 
                className={`absolute w-5 h-5 rounded-full bg-white top-0.5 transition-transform ${
                  settings.autoCalibration ? 'translate-x-5' : 'translate-x-0.5'
                }`} 
              />
            </div>
          ) : (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              settings.autoCalibration 
                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' 
                : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
            }`}>
              {settings.autoCalibration ? 'Activé' : 'Désactivé'}
            </span>
          )}
        </div>

        {/* Orientation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Orientation
          </label>
          {isEditing ? (
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSettings({ ...settings, orientation: 'portrait' })}
                className={`p-3 rounded-lg border flex items-center justify-center gap-2 ${
                  settings.orientation === 'portrait'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 4a3 3 0 013-3h4a3 3 0 013 3v12a3 3 0 01-3 3H8a3 3 0 01-3-3V4zm3-1h4a1 1 0 011 1v12a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Portrait</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSettings({ ...settings, orientation: 'landscape' })}
                className={`p-3 rounded-lg border flex items-center justify-center gap-2 ${
                  settings.orientation === 'landscape'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-300'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 5a3 3 0 013-3h8a3 3 0 013 3v10a3 3 0 01-3 3H6a3 3 0 01-3-3V5zm1 0a1 1 0 011-1h8a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V5z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Paysage</span>
              </motion.button>
            </div>
          ) : (
            <div className="p-2.5 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white flex items-center gap-2">
              {settings.orientation === 'portrait' ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 4a3 3 0 013-3h4a3 3 0 013 3v12a3 3 0 01-3 3H8a3 3 0 01-3-3V4zm3-1h4a1 1 0 011 1v12a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  Portrait
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 5a3 3 0 013-3h8a3 3 0 013 3v10a3 3 0 01-3 3H6a3 3 0 01-3-3V5zm1 0a1 1 0 011-1h8a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V5z" clipRule="evenodd" />
                  </svg>
                  Paysage
                </>
              )}
            </div>
          )}
        </div>

        {isEditing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4 py-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-sm text-blue-800 dark:text-blue-300 mt-2"
          >
            <p className="font-medium">Conseils:</p>
            <ul className="mt-1 list-disc list-inside">
              <li>Une résolution élevée donne une meilleure qualité mais ralentit l'impression.</li>
              <li>Augmenter l'intensité pour des plaques plus sombres.</li>
              <li>La calibration automatique est recommandée pour plus de précision.</li>
            </ul>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default PrinterSettings;
