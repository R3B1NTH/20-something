export interface IndexedDBWish {
  id: string;
  author: string;
  message: string;
  createdAt: number;
}

const DB_NAME = 'twenty-two-keepsake-db';
const DB_VERSION = 1;
const STORE_NAME = 'wishes';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB.'));
  });
}

export async function getAllWishes(): Promise<IndexedDBWish[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      const items = (request.result as IndexedDBWish[]) || [];
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    request.onerror = () => reject(request.error ?? new Error('Failed to read wishes.'));
    tx.oncomplete = () => db.close();
  });
}

export async function saveWish(author: string, message: string): Promise<IndexedDBWish> {
  const db = await openDatabase();
  const wish: IndexedDBWish = {
    id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    author: author.trim() || 'Anonymous',
    message: message.trim(),
    createdAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.add(wish);

    request.onsuccess = () => resolve(wish);
    request.onerror = () => reject(request.error ?? new Error('Failed to save wish.'));
    tx.oncomplete = () => db.close();
  });
}

export async function removeWish(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error ?? new Error('Failed to delete wish.'));
    tx.oncomplete = () => db.close();
  });
}
