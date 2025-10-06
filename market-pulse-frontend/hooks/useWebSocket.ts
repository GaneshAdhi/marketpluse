import { useEffect, useRef, useState } from 'react';

const RECONNECT_DELAY_BASE = 1000; // 1 second
const MAX_RECONNECT_DELAY = 30000; // 30 seconds

const useWebSocket = (url: string, onMessage: (data: any) => void) => {
  const ws = useRef<WebSocket | null>(null);
  const reconnectAttempts = useRef(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!url) return;

    const connect = () => {
      console.log(`WebSocket: connecting to ${url}...`);
      ws.current = new WebSocket(url);

      ws.current.onopen = () => {
        console.log('WebSocket: connected');
        setIsConnected(true);
        reconnectAttempts.current = 0; // Reset attempts on successful connection
      };

      ws.current.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          onMessage(message);
        } catch (error) {
          console.error('WebSocket: error parsing message', error);
        }
      };

      ws.current.onclose = () => {
        console.log('WebSocket: disconnected');
        setIsConnected(false);
        
        // Exponential backoff for reconnection
        const delay = Math.min(
            RECONNECT_DELAY_BASE * Math.pow(2, reconnectAttempts.current),
            MAX_RECONNECT_DELAY
        );

        console.log(`WebSocket: attempting to reconnect in ${delay / 1000}s...`);
        
        setTimeout(() => {
            reconnectAttempts.current++;
            connect();
        }, delay);
      };

      ws.current.onerror = (error) => {
        console.error('WebSocket: error:', error);
        // The onclose event will be fired next, which will handle reconnection.
        ws.current?.close();
      };
    };

    connect();

    // Cleanup on component unmount
    return () => {
      if (ws.current) {
        // Remove the onclose listener to prevent reconnection attempts on unmount
        ws.current.onclose = null;
        ws.current.close();
        console.log('WebSocket: connection closed on cleanup.');
      }
    };
  }, [url, onMessage]);

  return { isConnected };
};

export default useWebSocket;