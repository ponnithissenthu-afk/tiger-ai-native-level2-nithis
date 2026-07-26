import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Droplets, Wind, Sunrise, Sunset, SunMedium } from 'lucide-react';
import { DailyWeatherData, TempUnit, SpeedUnit } from '../types';
import { getWeatherCondition, formatTemp, formatSpeed, formatDayName, formatTime } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface DailyForecastSectionProps {
  daily: DailyWeatherData;
  tempUnit: TempUnit;
  speedUnit: SpeedUnit;
}

export const DailyForecastSection: React.FC<DailyForecastSectionProps> = ({
  daily,
  tempUnit,
  speedUnit
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First day open by default

  // Calculate absolute min & max temperatures for visual range spectrum bar across the week
  const allMax = Math.max(...daily.temperature_2m_max);
  const allMin = Math.min(...daily.temperature_2m_min);
  const tempRange = allMax - allMin || 1;

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-6">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            7-Day Weather Forecast
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            High and low temperatures, condition outlook, and rain probabilities
          </p>
        </div>
      </div>

      {/* 7-Day List */}
      <div className="space-y-2.5">
        {daily.time.slice(0, 7).map((dateStr, idx) => {
          const code = daily.weather_code[idx];
          const condition = getWeatherCondition(code, 1);
          const maxTemp = daily.temperature_2m_max[idx];
          const minTemp = daily.temperature_2m_min[idx];
          const precipProb = daily.precipitation_probability_max?.[idx] || 0;
          const precipSum = daily.precipitation_sum?.[idx] || 0;
          const windMax = daily.wind_speed_10m_max?.[idx] || 0;
          const uvMax = daily.uv_index_max?.[idx] || 0;
          const sunrise = daily.sunrise[idx] ? formatTime(daily.sunrise[idx]) : '--:--';
          const sunset = daily.sunset[idx] ? formatTime(daily.sunset[idx]) : '--:--';

          // Calculate percentage offsets for min/max temperature visual bar
          const minPercent = Math.max(0, Math.min(100, ((minTemp - allMin) / tempRange) * 100));
          const maxPercent = Math.max(0, Math.min(100, ((maxTemp - allMin) / tempRange) * 100));
          const barWidth = Math.max(8, maxPercent - minPercent);

          const isExpanded = expandedIndex === idx;

          return (
            <div
              key={dateStr}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isExpanded
                  ? 'bg-blue-50/60 border-blue-300 shadow-2xs'
                  : 'bg-slate-50/80 border-slate-200/80 hover:bg-slate-100/80'
              }`}
            >
              {/* Main Card Row */}
              <button
                type="button"
                onClick={() => toggleExpand(idx)}
                className="w-full p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left focus:outline-none cursor-pointer"
              >
                {/* Left: Day & Weather Icon/Label */}
                <div className="flex items-center gap-3 min-w-[200px]">
                  <div className="p-2.5 bg-white rounded-xl shadow-2xs border border-slate-200">
                    <WeatherIcon name={condition.iconName} className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 text-sm sm:text-base">
                      {formatDayName(dateStr, idx === 0)}
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      {condition.label}
                    </div>
                  </div>
                </div>

                {/* Middle: Rain probability badge */}
                <div className="flex items-center gap-2 min-w-[100px]">
                  {precipProb > 0 ? (
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-cyan-50 text-cyan-700 border border-cyan-200 flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5" />
                      <span>{precipProb}%</span>
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400 font-semibold hidden sm:inline">Dry</span>
                  )}
                </div>

                {/* Right: Temp range & visual bar */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="text-xs font-semibold text-slate-500 w-12 text-right">
                    {formatTemp(minTemp, tempUnit)}
                  </span>

                  {/* Temperature spectrum bar */}
                  <div className="w-28 sm:w-36 h-2 bg-slate-200 rounded-full relative overflow-hidden shrink-0">
                    <div
                      className="absolute h-full rounded-full bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-500"
                      style={{
                        left: `${minPercent}%`,
                        width: `${barWidth}%`
                      }}
                    />
                  </div>

                  <span className="text-sm font-bold text-slate-800 w-12 text-left">
                    {formatTemp(maxTemp, tempUnit)}
                  </span>

                  <span className="p-1 text-slate-400 hover:text-slate-600">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>
              </button>

              {/* Expandable Daily Details Drawer */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-3 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white/60">
                  <div className="p-2.5 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-center gap-2">
                    <Wind className="w-4 h-4 text-blue-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Max Wind</span>
                      <span className="font-bold text-slate-800">{formatSpeed(windMax, speedUnit)}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-cyan-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Precipitation</span>
                      <span className="font-bold text-slate-800">{precipSum.toFixed(1)} mm</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-center gap-2">
                    <SunMedium className="w-4 h-4 text-amber-500" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Max UV Index</span>
                      <span className="font-bold text-slate-800">{uvMax.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-center gap-2">
                    <Sunrise className="w-4 h-4 text-orange-500" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Sun Hours</span>
                      <span className="font-bold text-slate-800">{sunrise} - {sunset}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
