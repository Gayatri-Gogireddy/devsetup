import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

// Create Context
const ToastContext = createContext();

// Toast Types Config
const TOAST_TYPES = {
  success: {
    icon: <CheckCircle size={18} />,
    style: 'bg-green-500/10 text-green-400 border border-green-500/20'
  },
  error: {
    icon: <XCircle size={18} />,
    style: 'bg-red-500/10 text-red-400 border border-red-500/20'
  },
  warning: {
    icon: <AlertTriangle size={18} />,
    style: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
  },
  info: {
    icon: <Info size={18} />,
    style: 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
  }
};

// Provider
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Add Toast
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();

    const newToast = {
      id,
      message,
      type,
    };

    setToasts((prev) => [...prev, newToast]);

    // Auto remove after 3s
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, []);

  // Remove Toast
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Toast UI */}
      <div className="fixed top-5 right-5 z-50 space-y-3">
        {toasts.map((toast) => {
          const config = TOAST_TYPES[toast.type];

          return (
            <div
              key={toast.id}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg backdrop-blur ${config.style}`}
            >
              {config.icon}
              <span className="text-sm font-medium">{toast.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

// Hook
export const useToast = () => useContext(ToastContext);