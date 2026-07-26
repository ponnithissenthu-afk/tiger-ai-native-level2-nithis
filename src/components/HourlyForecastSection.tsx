import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Bar,
  ComposedChart
} from 'recharts';
import { Clock, BarChart2, List, Droplets } from 'lucide-react';
import { HourlyWeatherData, TempUnit } from '../types';
import { getWeatherCondition, formatTemp, formatTime } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastSectionProps {
  hourly: HourlyWeatherData;
  tempUnit: TempUnit;
}

export const HourlyForecastSection: React.FC<HourlyForecastSectionProps> = ({
  hourly,
  tempUnit
}) => {
  const [viewMode, setViewMode] = useState<'cards' | 'chart'>('cards');

  // Take next 24 hours
  const hoursCount = 24;
  const hourlyData = hourly.time.slice(0, hoursCount).map((timeStr, idx) => {
    const rawTemp = hourly.temperature_2m[idx];
    const precipProb = hourly.precipitation_probability[idx] || 0;
    const code = hourly.weather_code[idx] || 0;
    const condition = getWeatherCondition(code, 1);
    const displayTemp = tempUnit === 'F' ? Math.round((rawTemp * 9) / 5 + 32) : Math.round(rawTemp);

    return {
      timeIso: timeStr,
      timeLabel: idx === 0 ? 'Now' : formatTime(timeStr),
      temp: displayTemp,
      rawTemp,
      precipProb,
      code,
      condition
    };
  });

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">
              24-Hour Forecast
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Hourly temperature trends and precipitation probability
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'cards'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('chart')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'chart'
                ? 'bg-white text-blue-600 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Chart</span>
          </button>
        </div>
      </div>

      {/* View 1: Horizontal Scrollable Cards */}
      {viewMode === 'cards' && (
        <div className="flex gap-3 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin scrollbar-thumb-slate-300">
          {hourlyData.map((item, idx) => (
            <div
              key={item.timeIso}
              className={`snap-start shrink-0 w-24 p-3.5 rounded-2xl border text-center transition-all hover:scale-[1.03] ${
                idx === 0
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-300'
              }`}
            >
              <div className={`text-xs font-bold ${idx === 0 ? 'text-white' : 'text-slate-500'}`}>
                {item.timeLabel}
              </div>

              <div className="my-3 flex justify-center">
                <WeatherIcon
                  name={item.condition.iconName}
                  className={`w-7 h-7 ${idx === 0 ? 'text-white' : 'text-blue-600'}`}
                />
              </div>

              <div className="text-base font-extrabold">
                {formatTemp(item.rawTemp, tempUnit)}
              </div>

              {item.precipProb > 0 && (
                <div className={`mt-2 flex items-center justify-center gap-1 text-[11px] font-bold ${
                  idx === 0 ? 'text-cyan-200' : 'text-cyan-700'
                }`}>
                  <Droplets className="w-3 h-3" />
                  <span>{item.precipProb}%</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* View 2: Interactive Recharts Graph */}
      {viewMode === 'chart' && (
        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="timeLabel" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis yAxisId="temp" stroke="#64748b" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
              <YAxis yAxisId="rain" orientation="right" domain={[0, 100]} hide />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 text-white p-3 rounded-xl text-xs shadow-xl border border-slate-700 space-y-1">
                        <p className="font-bold border-b border-slate-700 pb-1">{data.timeLabel}</p>
                        <p className="text-blue-400 font-semibold">{data.condition.label}</p>
                        <p className="text-sm font-bold">Temp: {formatTemp(data.rawTemp, tempUnit)}</p>
                        <p className="text-cyan-300">Rain Prob: {data.precipProb}%</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar yAxisId="rain" dataKey="precipProb" fill="#38bdf8" opacity={0.4} radius={[4, 4, 0, 0]} barSize={12} />
              <Line
                yAxisId="temp"
                type="monotone"
                dataKey="temp"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 3, fill: '#2563eb' }}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};
