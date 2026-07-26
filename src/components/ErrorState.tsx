import React from 'react';
import { AlertTriangle, RefreshCw, Search } from 'lucide-react';
import { DEFAULT_CITIES } from '../services/weatherApi';
import { LocationInfo } from '../types';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  onSelectCity: (city: LocationInfo) => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry, onSelectCity }) => {
  return (
    <div className="max-w-xl mx-auto my-12 p-8 bg-white rounded-3xl border border-red-200 shadow-md text-center space-y-6">
      <div className="p-4 bg-red-100 text-red-600 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-slate-800">
          Weather Data Unavailable
        </h3>
        <p className="text-sm text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
          {message || 'City not found or network error. Please try searching for another city or check your internet connection.'}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onRetry}
          className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      </div>

      {/* Suggested popular locations as fallback */}
      <div className="pt-6 border-t border-slate-200">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-center gap-1">
          <Search className="w-3.5 h-3.5" />
          Or try one of these major cities:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {DEFAULT_CITIES.slice(0, 5).map((city) => (
            <button
              key={city.name}
              type="button"
              onClick={() => onSelectCity(city)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
