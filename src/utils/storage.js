import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveItem(key, value) {
  try {
    const serialized = JSON.stringify(value);
    await AsyncStorage.setItem(key, serialized);
  } catch (error) {
    console.warn([storage] Failed to save key "${key}":, error);
  }
}

export async function loadItem(key, fallback = null) {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn([storage] Failed to load key "${key}":, error);
    return fallback;
  }
}

export async function removeItem(key) {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.warn([storage] Failed to remove key "${key}":, error);
  }
}

// Revision 12: update layout spacing and typography
