import React from 'react';
import { MapPin, Star, Thermometer, ArrowUp, ArrowDown, Droplets, Wind } from 'lucide-react';
import { LocationInfo, CurrentWeatherData, DailyWeatherData, TempUnit, SpeedUnit } from '../types';
import { getWeatherCondition, formatTemp, formatSpeed } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  location: LocationInfo;
  current: CurrentWeatherData;
  daily: DailyWeatherData;
  tempUnit: TempUnit;
  speedUnit: SpeedUnit;
  isSaved: boolean;
  onToggleSave: () => void;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  location,
  current,
  daily,
  tempUnit,
  speedUnit,
  isSaved,
  onToggleSave
}) => {
  const condition = getWeatherCondition(current.weather_code, current.is_day);
  const maxToday = daily.temperature_2m_max[0];
  const minToday = daily.temperature_2m_min[0];

  return (
    <div className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white bg-gradient-to-br ${condition.bgGradient} shadow-2xl transition-all duration-500 border border-white/20`}>
      {/* Background Subtle Glow Overlay */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Row: Location info & Save Button */}
      <div className="relative z-10 flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="p-1.5 bg-white/20 backdrop-blur-md rounded-xl text-white">
              <MapPin className="w-4 h-4" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {location.name}
            </h2>
            {location.countryCode && (
              <span className="px-2 py-0.5 text-xs font-bold uppercase bg-white/20 backdrop-blur-md rounded-lg tracking-wider">
                {location.countryCode}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-white/80 font-medium">
            {[location.region, location.country].filter(Boolean).join(', ')}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSave}
          title={isSaved ? 'Remove from saved locations' : 'Save this location'}
          className={`p-3 rounded-2xl backdrop-blur-md border transition-all active:scale-90 flex items-center gap-2 cursor-pointer ${
            isSaved
              ? 'bg-amber-400 text-slate-900 border-amber-300 shadow-md shadow-amber-400/20'
              : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
          }`}
        >
          <Star className={`w-5 h-5 ${isSaved ? 'fill-slate-900' : ''}`} />
          <span className="hidden sm:inline text-xs font-bold">
            {isSaved ? 'Saved' : 'Save'}
          </span>
        </button>
      </div>

      {/* Main Temp & Weather Status Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center my-4">
        {/* Left: Huge Temp & Icon */}
        <div className="flex items-center gap-6">
          <div className="p-4 sm:p-5 bg-white/15 backdrop-blur-md rounded-3xl border border-white/20 shadow-inner flex items-center justify-center shrink-0">
            <WeatherIcon name={condition.iconName} className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-md text-white" />
          </div>

          <div>
            <div className="text-5xl sm:text-7xl font-black tracking-tight drop-shadow-sm">
              {formatTemp(current.temperature_2m, tempUnit)}
            </div>
            <div className="text-lg sm:text-xl font-semibold text-white/90 mt-1 flex items-center gap-2">
              <span>{condition.label}</span>
            </div>
          </div>
        </div>

        {/* Right: Key Details Pills */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 space-y-3">
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-medium">
            {condition.description}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-semibold">
            {/* Feels Like */}
            <div className="flex items-center gap-2 p-2 rounded-xl bg-black/10">
              <Thermometer className="w-4 h-4 text-white/70" />
              <div>
                <span className="text-[10px] uppercase tracking-wider opacity-75 block">Feels Like</span>
                <span>{formatTemp(current.apparent_temperature, tempUnit)}</span>
              </div>
            </div>

            {/* High / Low Today */}
            <div className="flex items-center gap-2 p-2 rounded-xl bg-black/10">
              <div className="flex flex-col text-[10px] uppercase tracking-wider opacity-75">
                <span>High / Low</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-amber-200 flex items-center font-bold">
                  <ArrowUp className="w-3 h-3 inline" />
                  {formatTemp(maxToday, tempUnit)}
                </span>
                <span className="opacity-50">/</span>
                <span className="text-cyan-200 flex items-center font-bold">
                  <ArrowDown className="w-3 h-3 inline" />
                  {formatTemp(minToday, tempUnit)}
                </span>
              </div>
            </div>

            {/* Humidity */}
            <div className="flex items-center gap-2 p-2 rounded-xl bg-black/10">
              <Droplets className="w-4 h-4 text-cyan-200" />
              <div>
                <span className="text-[10px] uppercase tracking-wider opacity-75 block">Humidity</span>
                <span>{current.relative_humidity_2m}%</span>
              </div>
            </div>

            {/* Wind */}
            <div className="flex items-center gap-2 p-2 rounded-xl bg-black/10">
              <Wind className="w-4 h-4 text-white/80" />
              <div>
                <span className="text-[10px] uppercase tracking-wider opacity-75 block">Wind Speed</span>
                <span>{formatSpeed(current.wind_speed_10m, speedUnit)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
