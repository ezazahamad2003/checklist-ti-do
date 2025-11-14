import { TodoItem } from './types';

const TODOS_KEY = 'scopic-todos';

// Check if we're in the browser
const isBrowser = typeof window !== 'undefined';

// Todo helpers
export const loadTodos = (): TodoItem[] => {
  if (!isBrowser) return [];
  
  try {
    const stored = localStorage.getItem(TODOS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading todos:', error);
  }
  return [];
};

export const saveTodos = (todos: TodoItem[]): void => {
  if (!isBrowser) return;
  
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};
