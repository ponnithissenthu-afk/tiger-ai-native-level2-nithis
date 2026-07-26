import React from 'react';
import { CloudSun, Star, Settings2, RefreshCw } from 'lucide-react';
import { TempUnit, SpeedUnit, LocationInfo } from '../types';

interface NavbarProps {
  tempUnit: TempUnit;
  speedUnit: SpeedUnit;
  onToggleTempUnit: () => void;
  onToggleSpeedUnit: () => void;
  savedCount: number;
  onOpenSavedModal: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  currentLocation?: LocationInfo | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  tempUnit,
  speedUnit,
  onToggleTempUnit,
  onToggleSpeedUnit,
  savedCount,
  onOpenSavedModal,
  onRefresh,
  isRefreshing = false
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-xl shadow-md shadow-blue-500/20 text-white flex items-center justify-center">
            <CloudSun className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-800">
              Weather Intelligence
            </h1>
            <p className="text-[10px] sm:text-xs text-slate-500 font-semibold tracking-wide">
              Powered by Open-Meteo
            </p>
          </div>
        </div>

        {/* Header Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Refresh Button */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Refresh weather data"
            className="p-2 text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
          </button>

          {/* Temperature Unit Toggle Button */}
          <button
            type="button"
            onClick={onToggleTempUnit}
            title={`Switch to °${tempUnit === 'C' ? 'F' : 'C'}`}
            className="px-3 py-1.5 text-xs font-bold bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs hover:border-slate-300 rounded-xl transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer text-slate-700"
          >
            <span className={tempUnit === 'C' ? 'text-blue-600 font-extrabold' : 'text-slate-400'}>°C</span>
            <span className="text-slate-300">|</span>
            <span className={tempUnit === 'F' ? 'text-blue-600 font-extrabold' : 'text-slate-400'}>°F</span>
          </button>

          {/* Speed Unit Toggle Button */}
          <button
            type="button"
            onClick={onToggleSpeedUnit}
            title={`Current speed unit: ${speedUnit}`}
            className="hidden sm:flex px-3 py-1.5 text-xs font-bold bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs hover:border-slate-300 rounded-xl transition-all items-center gap-1.5 text-slate-700 cursor-pointer"
          >
            <Settings2 className="w-3.5 h-3.5 text-slate-400" />
            <span>{speedUnit.toUpperCase()}</span>
          </button>

          {/* Favorites Button */}
          <button
            type="button"
            onClick={onOpenSavedModal}
            title="Saved Locations"
            className="px-3 py-1.5 text-xs font-bold bg-amber-50 hover:bg-amber-100/80 text-amber-800 border border-amber-200/80 rounded-xl transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer shadow-2xs"
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-500/20" />
            <span className="hidden sm:inline">Saved</span>
            {savedCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 bg-amber-500 text-white rounded-full text-[10px] font-extrabold">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
