import React from 'react';
import { motion } from 'framer-motion';

interface InfoCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'red' | 'purple' | 'orange';
  percentage?: number;
  trend?: 'up' | 'down' | 'stable';
}

const InfoCard: React.FC<InfoCardProps> = ({
  title,
  value,
  icon,
  color,
  percentage,
  trend
}) => {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-500 to-blue-700 text-white',
    green: 'bg-gradient-to-br from-green-500 to-green-700 text-white',
    red: 'bg-gradient-to-br from-red-500 to-red-700 text-white',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-700 text-white',
    orange: 'bg-gradient-to-br from-orange-500 to-orange-700 text-white'
  };

  const iconColorClass = `${colorClasses[color]} shadow-lg`;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
      className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
          <p className="text-2xl font-bold mt-1 text-gray-800 dark:text-white">{value}</p>
          
          {trend && (
            <div className="flex items-center mt-2">
              <div className={`text-xs font-medium flex items-center gap-1 ${
                trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-500'
              }`}>
                {trend === 'up' && (
                  <>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                    <span>{percentage}% depuis hier</span>
                  </>
                )}
                {trend === 'down' && (
                  <>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span>{percentage}% depuis hier</span>
                  </>
                )}
                {trend === 'stable' && (
                  <>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                    </svg>
                    <span>Stable</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-full ${iconColorClass}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export default InfoCard;
