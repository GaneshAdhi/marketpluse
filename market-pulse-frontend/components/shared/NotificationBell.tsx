import React, { useState, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';
import { BellIcon } from './icons/Icons';

export const NotificationBell: React.FC = () => {
  const { alerts, clearAlerts } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOnClickOutside(ref, () => setIsOpen(false));

  const handleClearAlerts = () => {
    clearAlerts();
    setIsOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setIsOpen(!isOpen)} className="relative">
        <BellIcon className="h-6 w-6 text-gray-400" />
        {alerts.length > 0 && (
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {alerts.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-10">
          <div className="p-3 border-b border-gray-700 flex justify-between items-center">
            <h3 className="font-semibold text-gray-200">Notifications</h3>
            {alerts.length > 0 && (
                <button onClick={handleClearAlerts} className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">
                    Clear All
                </button>
            )}
          </div>
          <ul className="py-2 max-h-96 overflow-y-auto">
            {alerts.length > 0 ? (
              alerts.map(alert => (
                <li key={alert.id} className="px-4 py-2 hover:bg-gray-700">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className={`w-2 h-2 rounded-full mr-3 ${alert.condition === 'Overbought' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                      <div>
                        <p className="text-sm font-semibold text-gray-200">{alert.assetName}</p>
                        <p className={`text-xs ${alert.condition === 'Overbought' ? 'text-red-400' : 'text-green-400'}`}>
                          {alert.condition} (RSI: {alert.rsiValue})
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">{new Date(alert.timestamp).toLocaleTimeString()}</p>
                  </div>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-center text-sm text-gray-400">No new notifications.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};