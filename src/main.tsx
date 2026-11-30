import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './index.rtl.css';

const themeStorageKey = 'portfolio-theme';
const savedTheme = localStorage.getItem(themeStorageKey) ?? localStorage.getItem('theme');
const systemPrefersDark = savedTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme === 'dark' || systemPrefersDark ? 'dark' : 'light';

if (!localStorage.getItem(themeStorageKey)) {
  localStorage.setItem(themeStorageKey, initialTheme);
}

document.documentElement.classList.remove('light', 'dark');
document.documentElement.classList.add(initialTheme);

createRoot(document.getElementById('root')!).render(<App />);