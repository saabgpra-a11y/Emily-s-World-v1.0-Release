import { AppState } from '../types';

const APP_STATE_KEY = 'emilyWorldAppState';

export const saveAppState = (state: AppState): void => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(APP_STATE_KEY, serializedState);
  } catch (error) {
    console.error("Error saving app state to localStorage:", error);
  }
};

export const loadAppState = (): AppState | undefined => {
  try {
    const serializedState = localStorage.getItem(APP_STATE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState) as AppState;
  } catch (error) {
    console.error("Error loading app state from localStorage:", error);
    return undefined;
  }
};

export const clearAppState = (): void => {
  try {
    localStorage.removeItem(APP_STATE_KEY);
  } catch (error) {
    console.error("Error clearing app state from localStorage:", error);
  }
};
