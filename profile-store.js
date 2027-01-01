(() => {
  const databaseName = "fortnite-hub-profile";
  const storeName = "avatars";
  const avatarKey = "profile-avatar";
  let databasePromise;

  function openDatabase() {
    if (!databasePromise) {
      databasePromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(databaseName, 1);
        request.onupgradeneeded = () => {
          if (!request.result.objectStoreNames.contains(storeName)) {
            request.result.createObjectStore(storeName);
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("Could not open avatar storage."));
      });
    }
    return databasePromise;
  }

  async function runTransaction(mode, operation) {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const request = operation(transaction.objectStore(storeName));
      let result;
      request.onsuccess = () => { result = request.result; };
      request.onerror = () => reject(request.error || new Error("Avatar storage request failed."));
      transaction.oncomplete = () => resolve(result);
      transaction.onerror = () => reject(transaction.error || new Error("Avatar storage transaction failed."));
      transaction.onabort = () => reject(transaction.error || new Error("Avatar storage transaction was aborted."));
    });
  }

  window.FortniteProfileStore = Object.freeze({
    saveAvatar: blob => runTransaction("readwrite", store => store.put(blob, avatarKey)),
    loadAvatar: () => runTransaction("readonly", store => store.get(avatarKey)),
    clearAvatar: () => runTransaction("readwrite", store => store.delete(avatarKey))
  });
})();
