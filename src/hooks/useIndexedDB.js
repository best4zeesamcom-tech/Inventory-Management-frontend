import { useState, useEffect, useCallback } from 'react';

export const useIndexedDB = () => {
  const [db, setDb] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const initDB = async () => {
      const request = indexedDB.open('InventoryDB', 1);
      
      request.onupgradeneeded = (event) => {
        const database = event.target.result;
        
        if (!database.objectStoreNames.contains('inventory')) {
          const inventoryStore = database.createObjectStore('inventory', { keyPath: 'id' });
          inventoryStore.createIndex('category', 'category', { unique: false });
          inventoryStore.createIndex('showroom', 'showroom', { unique: false });
        }
        
        if (!database.objectStoreNames.contains('activityLogs')) {
          const logsStore = database.createObjectStore('activityLogs', { keyPath: 'id' });
          logsStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
        
        if (!database.objectStoreNames.contains('pendingActions')) {
          database.createObjectStore('pendingActions', { keyPath: 'id' });
        }
      };
      
      request.onsuccess = (event) => {
        setDb(event.target.result);
      };
    };

    initDB();

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addItem = useCallback(async (item) => {
    if (!db) return;
    
    try {
    const transaction = db.transaction(['inventory'], 'readwrite');
    const store = transaction.objectStore('inventory');
    const result = await store.add({ ...item, id: Date.now() });
    
    await addActivityLog({
      action: 'Add Item',
      item: item.name,
      user: 'Current User',
      timestamp: new Date().toISOString()
    });
    
    return result;
    } catch (error) {
      console.error('Error adding item:', error);
      return null;
    }
  }, [db]);

  const updateItem = useCallback(async (item) => {
    if (!db) return;
    
    try {
    const transaction = db.transaction(['inventory'], 'readwrite');
    const store = transaction.objectStore('inventory');
    const result = await store.put(item);
    
    await addActivityLog({
      action: 'Update Item',
      item: item.name,
      user: 'Current User',
      timestamp: new Date().toISOString()
    });
    
    return result;
    } catch (error) {
      console.error('Error updating item:', error);
      return null;
    }
  }, [db]);

  const deleteItem = useCallback(async (id) => {
    if (!db) return;
    
    try {
    const transaction = db.transaction(['inventory'], 'readwrite');
    const store = transaction.objectStore('inventory');
    await store.delete(id);
    
    await addActivityLog({
      action: 'Delete Item',
      item: `Item ${id}`,
      user: 'Current User',
      timestamp: new Date().toISOString()
    });
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  }, [db]);

  const getAllItems = useCallback(async () => {
    if (!db) return [];
    
    try {
    const transaction = db.transaction(['inventory'], 'readonly');
    const store = transaction.objectStore('inventory');
    const result = await store.getAll();
    return Array.isArray(result) ? result : [];
    } catch (error) {
      console.error('Error getting all items:', error);
      return [];
    }
  }, [db]);

  const addActivityLog = useCallback(async (log) => {
    if (!db) return;
    
    try {
    const transaction = db.transaction(['activityLogs'], 'readwrite');
    const store = transaction.objectStore('activityLogs');
    await store.add({ ...log, id: Date.now() });
    } catch (error) {
      console.error('Error adding activity log:', error);
    }
  }, [db]);

  const getActivityLogs = useCallback(async () => {
    if (!db) return [];
    
    try {
    const transaction = db.transaction(['activityLogs'], 'readonly');
    const store = transaction.objectStore('activityLogs');
    const result = await store.getAll();
    const logs = Array.isArray(result) ? result : [];
    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } catch (error) {
      console.error('Error getting activity logs:', error);
      return [];
    }
  }, [db]);

  return {
    addItem,
    updateItem,
    deleteItem,
    getAllItems,
    getActivityLogs,
    isOnline
  };
};