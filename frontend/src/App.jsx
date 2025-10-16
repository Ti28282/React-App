import { ThemeProvider } from './components/ThemeProvider';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-500 dark:bg-gray-900 dark:text-white">
        <Dashboard />
      </div>
    </ThemeProvider>
  );
}