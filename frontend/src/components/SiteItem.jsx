import { useTheme } from './ThemeProvider';

export default function SiteItem({ site, visits, color, total }) {
  const { darkMode } = useTheme();
  const percent = Math.round((visits / total) * 100);

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-2xl backdrop-blur-sm bg-white/10 border transition-all hover:bg-white/20 ${
        darkMode ? 'border-white/10' : 'border-gray-200'
      }`}
    >
      <div className="flex items-center space-x-4">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
        <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
          {site}
        </span>
      </div>
      <div className="text-right">
        <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {visits} visits
        </div>
        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {percent}%
        </div>
      </div>
    </div>
  );
}