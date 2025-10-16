import { VictoryPie } from 'victory';

export default function DonutChart({ data, total }) {
  const chartData = data.map(item => ({
    x: item.site,
    y: item.visits,
    color: item.color,
  }));

  const colorScale = data.map(item => item.color);

  return (
    <div className="relative w-64 h-64">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-3xl font-light text-gray-900 dark:text-white">
          {Math.round((data[0].visits / total) * 100)}%
        </span>
      </div>
      <VictoryPie
        data={chartData}
        innerRadius={70}
        padAngle={2}
        radius={90}
        colorScale={colorScale}
        animate={{ duration: 1200, onLoad: { duration: 800 } }}
        labels={() => null}
        style={{
          data: {
            stroke: '#f9fafb',
            strokeWidth: 2,
          }
        }}
      />
    </div>
  );
}