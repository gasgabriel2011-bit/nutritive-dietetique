const LEGACY_KEY = 'nutrivie_progress_gallery';
const STORE = 'photos';

function openPhotoDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('nutrivie-progress', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function runPhotoRequest(mode, operation) {
  const database = await openPhotoDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE, mode);
      const request = operation(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

export function getLegacyPhotos() {
  try {
    const photos = JSON.parse(localStorage.getItem(LEGACY_KEY));
    return Array.isArray(photos) ? photos.filter(photo => typeof photo?.url === 'string' && /^https?:\/\//.test(photo.url)) : [];
  } catch {
    return [];
  }
}

export function getPhotos() {
  return runPhotoRequest('readonly', store => store.getAll());
}

export function addPhoto(photo) {
  return runPhotoRequest('readwrite', store => store.add(photo));
}

export function removePhoto(photo) {
  if (photo.file) return runPhotoRequest('readwrite', store => store.delete(photo.id));

  localStorage.setItem(LEGACY_KEY, JSON.stringify(getLegacyPhotos().filter(item => item.id !== photo.id)));
}
