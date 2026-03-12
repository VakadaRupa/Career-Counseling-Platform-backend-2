import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { io } from 'socket.io-client';

// Initialize socket connection
const socket = io('/', {
  transports: ['websocket', 'polling']
});

export const useApiData = (endpoint, tableName) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await api.get(endpoint);
      setData(result || []);
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();

    // Listen to real-time updates from Socket.io
    const handleCreated = (newItem) => {
      setData((prev) => [newItem, ...prev]);
    };

    const handleUpdated = (updatedItem) => {
      setData((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
    };

    const handleDeleted = ({ id }) => {
      setData((prev) => prev.filter((item) => item.id !== id));
    };

    socket.on(`${tableName}:created`, handleCreated);
    socket.on(`${tableName}:updated`, handleUpdated);
    socket.on(`${tableName}:deleted`, handleDeleted);

    return () => {
      socket.off(`${tableName}:created`, handleCreated);
      socket.off(`${tableName}:updated`, handleUpdated);
      socket.off(`${tableName}:deleted`, handleDeleted);
    };
  }, [fetchData, tableName]);

  const addItem = async (newItem) => {
    const result = await api.post(endpoint, newItem);
    return result;
  };

  const updateItem = async (id, updates) => {
    const result = await api.put(`${endpoint}/${id}`, updates);
    return result;
  };

  const deleteItem = async (id) => {
    await api.delete(`${endpoint}/${id}`);
  };

  return { data, loading, error, addItem, updateItem, deleteItem, refresh: fetchData };
};
