// @ts-expect-error - MMKV requires native build, types may not resolve in Expo Go
const storage = new MMKV({
  id: 'flower-shop-storage',
});

export { storage };

export const StorageKeys = {
  CART: 'cart',
  USER_PREFERENCES: 'user_preferences',
  AUTH_TOKEN: 'auth_token',
  BIOMETRIC_ENABLED: 'biometric_enabled',
  LANGUAGE: 'language',
  FAVORITES: 'favorites',
  ADDRESSES: 'addresses',
  LAST_LOGIN: 'last_login',
} as const;

class StorageService {
  set<T>(key: string, value: T): void {
    try {
      const jsonValue = JSON.stringify(value);
      storage.set(key, jsonValue);
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }

  get<T>(key: string): T | null {
    try {
      const value = storage.getString(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  }

  setString(key: string, value: string): void {
    storage.set(key, value);
  }

  getString(key: string): string | undefined {
    return storage.getString(key);
  }

  setBoolean(key: string, value: boolean): void {
    storage.set(key, value);
  }

  getBoolean(key: string): boolean {
    return storage.getBoolean(key) ?? false;
  }

  setNumber(key: string, value: number): void {
    storage.set(key, value);
  }

  getNumber(key: string): number | undefined {
    return storage.getNumber(key);
  }

  delete(key: string): void {
    storage.delete(key);
  }

  clearAll(): void {
    storage.clearAll();
  }

  contains(key: string): boolean {
    return storage.contains(key);
  }

  getAllKeys(): string[] {
    return storage.getAllKeys();
  }
}

export const storageService = new StorageService();

export const cartStorage = {
  save: (cart: any) => storageService.set(StorageKeys.CART, cart),
  load: () => storageService.get(StorageKeys.CART),
  clear: () => storageService.delete(StorageKeys.CART),
};

export const preferencesStorage = {
  save: (prefs: any) => storageService.set(StorageKeys.USER_PREFERENCES, prefs),
  load: () => storageService.get(StorageKeys.USER_PREFERENCES),
  clear: () => storageService.delete(StorageKeys.USER_PREFERENCES),
};

export const authStorage = {
  setToken: (token: string) => storageService.setString(StorageKeys.AUTH_TOKEN, token),
  getToken: () => storageService.getString(StorageKeys.AUTH_TOKEN),
  clearToken: () => storageService.delete(StorageKeys.AUTH_TOKEN),
  setBiometricEnabled: (enabled: boolean) =>
    storageService.setBoolean(StorageKeys.BIOMETRIC_ENABLED, enabled),
  isBiometricEnabled: () => storageService.getBoolean(StorageKeys.BIOMETRIC_ENABLED),
};
