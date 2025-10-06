// context/AppContext.tsx

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import type {
  AppContextType,
  Asset,
  Contact,
  View,
  Alert,
  ToastMessage,
  ToastContextType,
} from "../types";
import {
  fetchInitialAssets,
  fetchInitialContacts,
} from "../services/apiService";
import useWebSocket from "../hooks/useWebSocket";
import { FullScreenSpinner } from "../components/shared/Spinner";

// Define a type for the incoming RSI message
interface RsiMessage {
  token_address: string;
  rsi: number;
  status: string;
}

export const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);

export const useToasts = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToasts must be used within a ToastProvider");
  }
  return context;
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

// In a real app, this would come from an environment variable
const WEBSOCKET_URL = "ws://localhost:8081"; // <-- UPDATED: Point to our new RSI WebSocket

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [assets, setAssets] = useState<Asset[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedAssetId, setSelectedAssetId] = useState<string>("btc");
  const [loading, setLoading] = useState(true);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // --- WebSocket Handler ---
  // This function is called every time a new message arrives from the WebSocket
  const handleWebSocketMessage = useCallback((rsiMessage: RsiMessage) => {
    setAssets((prevAssets) => {
      // Find the asset that corresponds to the message
      const assetToUpdate = prevAssets.find(
        (a) => a.id === rsiMessage.token_address.toLowerCase()
      );

      if (!assetToUpdate) {
        return prevAssets; // If no matching asset, do nothing
      }

      // Check for overbought/oversold alerts
      if (
        rsiMessage.status === "Overbought" ||
        rsiMessage.status === "Oversold"
      ) {
        const newAlert: Alert = {
          id: `${assetToUpdate.id}-${Date.now()}`,
          assetName: assetToUpdate.name,
          condition: rsiMessage.status,
          rsiValue: rsiMessage.rsi.toFixed(2),
          timestamp: Date.now(),
        };
        // Add new alert, ensuring no duplicates for the same condition recently
        setAlerts((prevAlerts) => {
          const recentAlertExists = prevAlerts.some(
            (a) =>
              a.assetName === newAlert.assetName &&
              a.condition === newAlert.condition
          );
          if (!recentAlertExists) return [newAlert, ...prevAlerts].slice(0, 20);
          return prevAlerts;
        });
      }

      // Update the asset with the new RSI value and add to history
      return prevAssets.map((asset) =>
        asset.id === assetToUpdate.id
          ? {
              ...asset,
              currentRsi: rsiMessage.rsi,
              // Add the new data point to the RSI history for charting
              rsiHistory: [
                ...asset.rsiHistory,
                { time: Date.now(), value: rsiMessage.rsi },
              ].slice(-100), // Keep last 100 points
            }
          : asset
      );
    });
  }, []);

  // Use the custom WebSocket hook
  useWebSocket(WEBSOCKET_URL, handleWebSocketMessage);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        const [initialAssets, initialContacts] = await Promise.all([
          fetchInitialAssets(),
          fetchInitialContacts(),
        ]);
        setAssets(initialAssets);
        setContacts(initialContacts);
      } catch (error) {
        console.error("Failed to load initial data", error);
        addToast("Failed to load initial data", "error");
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, type: "success" | "error" | "info" = "info") => {
      const id = Date.now();
      setToasts((prevToasts) => [...prevToasts, { id, message, type }]);
      setTimeout(() => {
        removeToast(id);
      }, 5000);
    },
    [removeToast]
  );

  const toggleTaskCompletion = useCallback(
    (contactId: string, taskId: string) => {
      setContacts((prevContacts) =>
        prevContacts.map((contact) =>
          contact.id === contactId
            ? {
                ...contact,
                tasks: contact.tasks.map((task) =>
                  task.id === taskId
                    ? { ...task, completed: !task.completed }
                    : task
                ),
              }
            : contact
        )
      );
    },
    []
  );

  const addTask = useCallback((contactId: string, taskText: string) => {
    const newTask = {
      id: `t-${Date.now()}`,
      text: taskText,
      completed: false,
    };
    setContacts((prevContacts) =>
      prevContacts.map((contact) =>
        contact.id === contactId
          ? { ...contact, tasks: [...contact.tasks, newTask] }
          : contact
      )
    );
  }, []);

  const editTask = useCallback(
    (contactId: string, taskId: string, newText: string) => {
      setContacts((prevContacts) =>
        prevContacts.map((contact) =>
          contact.id === contactId
            ? {
                ...contact,
                tasks: contact.tasks.map((task) =>
                  task.id === taskId ? { ...task, text: newText } : task
                ),
              }
            : contact
        )
      );
    },
    []
  );

  const deleteTask = useCallback((contactId: string, taskId: string) => {
    setContacts((prevContacts) =>
      prevContacts.map((contact) =>
        contact.id === contactId
          ? {
              ...contact,
              tasks: contact.tasks.filter((task) => task.id !== taskId),
            }
          : contact
      )
    );
  }, []);

  const clearAlerts = () => {
    setAlerts([]);
  };

  if (loading) {
    return <FullScreenSpinner />;
  }

  const appContextValue: AppContextType = {
    currentView,
    setCurrentView,
    assets,
    contacts,
    selectedAssetId,
    setSelectedAssetId,
    toggleTaskCompletion,
    addTask,
    editTask,
    deleteTask,
    alerts,
    clearAlerts,
    addToast,
  };

  const toastContextValue: ToastContextType = {
    toasts,
    addToast,
    removeToast,
  };

  return (
    <AppContext.Provider value={appContextValue}>
      <ToastContext.Provider value={toastContextValue}>
        {children}
      </ToastContext.Provider>
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
