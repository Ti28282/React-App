import { useMemo } from 'react';
import DonutChart from './DonutChart';
import SiteItem from './SiteItem';
import { useTheme } from './ThemeProvider';
import { Get } from '../web/Info'

const Get_MOCK_DATA = await Get()
console.log(Get_MOCK_DATA)

const MOCK_DATA = [
  { site: 'youtube.com', visits: 120, color: '#ef4444' },
  { site: 'github.com', visits: 95, color: '#10b981' },
  { site: 'stackoverflow.com', visits: 70, color: '#6366f1' },
  { site: 'other', visits: 40, color: '#f97316' },
];
console.log(MOCK_DATA)
const MY_MOCK_DATA = [
  { site: 'Dta.com', visits: 200, color: '#ef4444' },
  { site: 'LOL.com', visits: 1, color: '#10b981' },
  { site: 'low.com', visits: 44, color: '#6366f1' },
  { site: 'other', visits: 40, color: '#f97316' },
];


export default function Dashboard() {
  const { darkMode } = useTheme();
  const total = useMemo(() => Get_MOCK_DATA.reduce((sum, s) => sum + s.visits, 0), []);

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className={`text-4xl font-light tracking-tight mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          My Digital Life
        </h1>
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Статистика посещений за последнюю неделю
        </p>
      </div>

      <div className="flex justify-center mb-12">
        <DonutChart data={Get_MOCK_DATA} total={total} />
      </div>

      <div className="space-y-4">
        {Get_MOCK_DATA.map((item) => (
          <SiteItem
            key={item.site}
            site={item.site}
            visits={item.visits}
            color={item.color}
            total={total}
          />
        ))}
      </div>
    </div>
  );
}