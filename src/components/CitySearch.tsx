import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Loader2, Navigation } from 'lucide-react';
import { GeocodingResult, LocationInfo } from '../types';
import { searchCities, DEFAULT_CITIES } from '../services/weatherApi';

interface CitySearchProps {
  onSelectLocation: (loc: LocationInfo) => void;
  onUseCurrentLocation: () => void;
  isLocating?: boolean;
}

export const CitySearch: React.FC<CitySearchProps> = ({
  onSelectLocation,
  onUseCurrentLocation,
  isLocating = false
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced geocoding search
  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setResults([]);
      setIsLoading(false);
      setErrorMsg(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const searchRes = await searchCities(query);
        setResults(searchRes);
        if (searchRes.length === 0) {
          setErrorMsg(`No city matching "${query}" found.`);
        }
      } catch (err) {
        console.error('Search error:', err);
        setErrorMsg('Unable to reach city search service.');
      } finally {
        setIsLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle clicking outside to close search dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item: GeocodingResult) => {
    const location: LocationInfo = {
      name: item.name,
      country: item.country,
      region: item.admin1 || item.admin2,
      countryCode: item.country_code,
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone
    };
    onSelectLocation(location);
    setQuery('');
    setIsOpen(false);
  };

  const handleQuickCitySelect = (loc: LocationInfo) => {
    onSelectLocation(loc);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      <div className="relative flex items-center">
        <div className="absolute left-3.5 text-slate-400 pointer-events-none">
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
          ) : (
            <Search className="w-5 h-5 text-slate-400" />
          )}
        </div>

        <input
          id="city-search-input"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search city (e.g., Tokyo, London, Paris, New York)..."
          className="w-full pl-11 pr-24 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600 transition-all text-sm sm:text-base font-medium"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            className="absolute right-12 p-1 text-slate-400 hover:text-slate-600 rounded-full transition-colors cursor-pointer"
            title="Clear input"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onUseCurrentLocation}
          disabled={isLocating}
          title="Use my current GPS location"
          className="absolute right-2 p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-xl shadow-xs transition-all flex items-center justify-center text-xs font-medium cursor-pointer"
        >
          {isLocating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Navigation className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 max-h-96 overflow-y-auto divide-y divide-slate-100">
          {/* Active search results */}
          {query.trim().length >= 2 && results.length > 0 && (
            <div className="py-2">
              <div className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                Matching Cities ({results.length})
              </div>
              {results.map((item) => (
                <button
                  key={`${item.id}-${item.latitude}-${item.longitude}`}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-800 text-sm sm:text-base">
                        {item.name}
                      </span>
                      <span className="ml-2 text-xs text-slate-500 font-medium">
                        {[item.admin1, item.country].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  </div>
                  {item.country_code && (
                    <span className="px-2 py-0.5 text-xs font-mono font-bold bg-slate-100 text-slate-600 rounded">
                      {item.country_code}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* No results error message */}
          {query.trim().length >= 2 && !isLoading && errorMsg && results.length === 0 && (
            <div className="p-4 text-center text-sm text-slate-500 font-medium">
              {errorMsg}
            </div>
          )}

          {/* Default Quick City suggestions when query is empty or short */}
          {query.trim().length < 2 && (
            <div className="p-3">
              <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Popular Destinations
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {DEFAULT_CITIES.map((city) => (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => handleQuickCitySelect(city)}
                    className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-blue-600 hover:text-white rounded-xl transition-all text-left cursor-pointer border border-slate-100"
                  >
                    <MapPin className="w-3.5 h-3.5 opacity-70 shrink-0" />
                    <span className="truncate">{city.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
