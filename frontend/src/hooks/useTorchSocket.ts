import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export const useTorchSocket = (routerId?: string) => {
  const [points, setPoints] = useState<{ timestamp: string; rxMbps: number; txMbps: number }[]>([]);

  useEffect(() => {
    if (!routerId) return;
    const socket = io('http://localhost:5000');
    socket.emit('join-router', routerId);
    socket.on('torch:update', (payload) => {
      setPoints((prev) => [...prev.slice(-19), payload]);
    });
    return () => socket.disconnect();
  }, [routerId]);

  return points;
};
