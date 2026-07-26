import React from 'react';
import {
  Wind,
  Compass,
  SunMedium,
  Droplets,
  Gauge,
  Eye,
  Thermometer,
  Sunrise,
  Sunset
} from 'lucide-react';
import { CurrentWeatherData, DailyWeatherData, SpeedUnit, TempUnit } from '../types';
import {
  formatSpeed,
  formatTemp,
  getWindDirectionLabel,
  getUvCategory,
  getHumidityLabel,
  formatTime
} from '../utils/weatherUtils';

interface WeatherStatsGridProps {
  current: CurrentWeatherData;
  daily: DailyWeatherData;
  speedUnit: SpeedUnit;
  tempUnit: TempUnit;
  hourlyVisibility?: number[];
  hourlyDewPoint?: number[];
}

export const WeatherStatsGrid: React.FC<WeatherStatsGridProps> = ({
  current,
  daily,
  speedUnit,
  tempUnit,
  hourlyVisibility,
  hourlyDewPoint
}) => {
  const windDirLabel = getWindDirectionLabel(current.wind_direction_10m);
  const uvInfo = getUvCategory(current.uv_index);
  const humidityLabel = getHumidityLabel(current.relative_humidity_2m);

  // Visibility in km or miles
  const visKm = hourlyVisibility && hourlyVisibility.length > 0
    ? (hourlyVisibility[0] / 1000).toFixed(1)
    : '10.0';

  // Dew point
  const dewPoint = hourlyDewPoint && hourlyDewPoint.length > 0
    ? hourlyDewPoint[0]
    : current.temperature_2m - ((100 - current.relative_humidity_2m) / 5);

  const sunrise = daily.sunrise[0] ? formatTime(daily.sunrise[0]) : '--:--';
  const sunset = daily.sunset[0] ? formatTime(daily.sunset[0]) : '--:--';

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {/* 1. Wind & Gusts Card */}
      <div className="bg-white p-4.5 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider">Wind</span>
          <Wind className="w-4 h-4 text-blue-600" />
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-slate-800">
            {formatSpeed(current.wind_speed_10m, speedUnit)}
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500 font-medium">
            <Compass
              className="w-3.5 h-3.5 text-blue-600 transition-transform duration-500"
              style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
            />
            <span>{windDirLabel} ({current.wind_direction_10m}°)</span>
          </div>
          {current.wind_gusts_10m > current.wind_speed_10m && (
            <div className="mt-1 text-[11px] text-amber-600 font-semibold">
              Gusts to {formatSpeed(current.wind_gusts_10m, speedUnit)}
            </div>
          )}
        </div>
      </div>

      {/* 2. UV Index Card */}
      <div className="bg-white p-4.5 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider">UV Index</span>
          <SunMedium className="w-4 h-4 text-amber-500" />
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl sm:text-2xl font-bold text-slate-800">
              {current.uv_index.toFixed(1)}
            </span>
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${uvInfo.color}`}>
              {uvInfo.level}
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 line-clamp-2 font-medium">
            {uvInfo.advice}
          </p>
        </div>
      </div>

      {/* 3. Humidity Card */}
      <div className="bg-white p-4.5 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider">Humidity</span>
          <Droplets className="w-4 h-4 text-cyan-600" />
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-slate-800">
            {current.relative_humidity_2m}%
          </div>
          {/* Progress bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-cyan-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, current.relative_humidity_2m)}%` }}
            />
          </div>
          <div className="mt-1 text-xs text-slate-500 font-medium">
            {humidityLabel}
          </div>
        </div>
      </div>

      {/* 4. Air Pressure Card */}
      <div className="bg-white p-4.5 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider">Pressure</span>
          <Gauge className="w-4 h-4 text-indigo-600" />
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-slate-800">
            {Math.round(current.pressure_msl || current.surface_pressure || 1013)} hPa
          </div>
          <div className="mt-1 text-xs text-slate-500 font-medium">
            {current.pressure_msl >= 1013 ? 'High pressure system' : 'Low pressure area'}
          </div>
        </div>
      </div>

      {/* 5. Visibility & Dew Point Card */}
      <div className="bg-white p-4.5 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider">Visibility</span>
          <Eye className="w-4 h-4 text-emerald-600" />
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-slate-800">
            {visKm} km
          </div>
          <div className="mt-1 text-xs text-slate-500 font-medium flex items-center gap-1">
            <Thermometer className="w-3 h-3 text-slate-400" />
            <span>Dew Point: {formatTemp(dewPoint, tempUnit)}</span>
          </div>
        </div>
      </div>

      {/* 6. Sunrise & Sunset Card */}
      <div className="bg-white p-4.5 rounded-3xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between col-span-2 sm:col-span-1">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider">Sun Cycle</span>
          <Sunrise className="w-4 h-4 text-amber-500" />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1">
              <Sunrise className="w-3.5 h-3.5 text-amber-500" />
              Sunrise
            </span>
            <span>{sunrise}</span>
          </div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1">
              <Sunset className="w-3.5 h-3.5 text-orange-500" />
              Sunset
            </span>
            <span>{sunset}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
