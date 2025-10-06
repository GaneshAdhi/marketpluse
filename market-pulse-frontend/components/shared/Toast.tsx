import React from 'react';
import { useToasts } from '../../context/AppContext';
import { CheckCircleIcon, BellAlertIcon } from './icons/Icons';

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToasts();
  
  const toastStyles = {
    success: {
      bg: 'bg-green-600',
      icon: <CheckCircleIcon className="h-6 w-6 text-white" />,
    },
    error: {
      bg: 'bg-red-600',
      icon: <BellAlertIcon className="h-6 w-6 text-white" />,
    },
    info: {
      bg: 'bg-blue-600',
      icon: <BellAlertIcon className="h-6 w-6 text-white" />,
    },
  };
    
  return (
    <div className="fixed bottom-5 right-5 z-50 w-full max-w-xs space-y-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`${toastStyles[toast.type].bg} text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-between animate-fade-in-up`}
        >
          <div className="flex items-center">
            {toastStyles[toast.type].icon}
            <span className="ml-3 font-semibold">{toast.message}</span>
          </div>
          <button onClick={() => removeToast(toast.id)} className="ml-4 font-bold text-xl opacity-70 hover:opacity-100">
             &times;
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
