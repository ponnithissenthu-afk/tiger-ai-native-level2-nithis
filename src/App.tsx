import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { CitySearch } from './components/CitySearch';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { WeatherStatsGrid } from './components/WeatherStatsGrid';
import { PlanningInsightsSection } from './components/PlanningInsightsSection';
import { HourlyForecastSection } from './components/HourlyForecastSection';
import { DailyForecastSection } from './components/DailyForecastSection';
import { SavedCitiesDrawer } from './components/SavedCitiesDrawer';
import { ErrorState } from './components/ErrorState';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { LocationInfo, WeatherForecastResponse, TempUnit, SpeedUnit } from './types';
import { fetchWeatherForecast, getLocationFromCoords, DEFAULT_CITIES } from './services/weatherApi';
import { CloudSun, Github, Sparkles } from 'lucide-react';

const SAVED_LOCATIONS_KEY = 'weather_app_saved_locations';
const TEMP_UNIT_KEY = 'weather_app_temp_unit';
const SPEED_UNIT_KEY = 'weather_app_speed_unit';

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<LocationInfo>(DEFAULT_CITIES[0]); // London default
  const [forecast, setForecast] = useState<WeatherForecastResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Preference Settings
  const [tempUnit, setTempUnit] = useState<TempUnit>(() => {
    return (localStorage.getItem(TEMP_UNIT_KEY) as TempUnit) || 'C';
  });

  const [speedUnit, setSpeedUnit] = useState<SpeedUnit>(() => {
    return (localStorage.getItem(SPEED_UNIT_KEY) as SpeedUnit) || 'kmh';
  });

  // Saved Cities
  const [savedLocations, setSavedLocations] = useState<LocationInfo[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_LOCATIONS_KEY);
      return stored ? JSON.parse(stored) : [DEFAULT_CITIES[0], DEFAULT_CITIES[1], DEFAULT_CITIES[2]];
    } catch {
      return [DEFAULT_CITIES[0], DEFAULT_CITIES[1]];
    }
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Load weather for location
  const loadWeatherData = useCallback(async (location: LocationInfo) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherForecast(location.latitude, location.longitude);
      setForecast(data);
      setCurrentLocation(location);
    } catch (err: unknown) {
      console.error('Failed to load weather data:', err);
      const message = err instanceof Error ? err.message : 'City not found or network error.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // On Initial Mount: Load default city
  useEffect(() => {
    loadWeatherData(currentLocation);
  }, [loadWeatherData]);

  // Handle unit toggles & persistence
  const toggleTempUnit = () => {
    const nextUnit: TempUnit = tempUnit === 'C' ? 'F' : 'C';
    setTempUnit(nextUnit);
    localStorage.setItem(TEMP_UNIT_KEY, nextUnit);
  };

  const toggleSpeedUnit = () => {
    const units: SpeedUnit[] = ['kmh', 'mph', 'ms'];
    const nextIndex = (units.indexOf(speedUnit) + 1) % units.length;
    const nextUnit = units[nextIndex];
    setSpeedUnit(nextUnit);
    localStorage.setItem(SPEED_UNIT_KEY, nextUnit);
  };

  // Saved Locations Handlers
  const isCurrentSaved = savedLocations.some(
    (loc) => loc.name.toLowerCase() === currentLocation.name.toLowerCase()
  );

  const toggleSaveCurrentLocation = () => {
    let updated: LocationInfo[];
    if (isCurrentSaved) {
      updated = savedLocations.filter(
        (loc) => loc.name.toLowerCase() !== currentLocation.name.toLowerCase()
      );
    } else {
      updated = [currentLocation, ...savedLocations];
    }
    setSavedLocations(updated);
    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(updated));
  };

  const removeSavedLocation = (targetLoc: LocationInfo) => {
    const updated = savedLocations.filter(
      (loc) => loc.name.toLowerCase() !== targetLoc.name.toLowerCase()
    );
    setSavedLocations(updated);
    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(updated));
  };

  // Browser Geolocation
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const loc = await getLocationFromCoords(latitude, longitude);
          await loadWeatherData(loc);
        } catch (err) {
          console.error('Error fetching location from coords:', err);
          await loadWeatherData({
            name: 'Current Location',
            latitude,
            longitude
          });
        } finally {
          setIsLocating(false);
        }
      },
      (geoError) => {
        console.warn('Geolocation error:', geoError);
        setIsLocating(false);
        setError('Location permission denied or unavailable. Please search for a city manually.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-blue-500 selection:text-white flex flex-col relative overflow-x-hidden">
      {/* Background Subtle Atmospheric Accents */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px]" />
      </div>

      {/* Top Navbar */}
      <Navbar
        tempUnit={tempUnit}
        speedUnit={speedUnit}
        onToggleTempUnit={toggleTempUnit}
        onToggleSpeedUnit={toggleSpeedUnit}
        savedCount={savedLocations.length}
        onOpenSavedModal={() => setIsSavedDrawerOpen(true)}
        onRefresh={() => loadWeatherData(currentLocation)}
        isRefreshing={isLoading}
        currentLocation={currentLocation}
      />

      {/* Main Container */}
      <main className="flex-1 relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* City Search Bar Section */}
        <section className="space-y-3">
          <CitySearch
            onSelectLocation={(loc) => loadWeatherData(loc)}
            onUseCurrentLocation={handleUseCurrentLocation}
            isLocating={isLocating}
          />

          {/* Quick Saved City Chips Bar */}
          {savedLocations.length > 0 && (
            <div className="flex items-center justify-center gap-2 flex-wrap pt-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Quick Switch:
              </span>
              {savedLocations.slice(0, 6).map((city) => (
                <button
                  key={`${city.name}-${city.latitude}`}
                  type="button"
                  onClick={() => loadWeatherData(city)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    city.name.toLowerCase() === currentLocation.name.toLowerCase()
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80 shadow-2xs'
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Content Body */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => loadWeatherData(currentLocation)}
            onSelectCity={(city) => loadWeatherData(city)}
          />
        ) : forecast ? (
          <div className="space-y-6 sm:space-y-8 animate-fade-in">
            {/* Hero Current Weather Card */}
            <CurrentWeatherCard
              location={currentLocation}
              current={forecast.current}
              daily={forecast.daily}
              tempUnit={tempUnit}
              speedUnit={speedUnit}
              isSaved={isCurrentSaved}
              onToggleSave={toggleSaveCurrentLocation}
            />

            {/* Detailed Weather Stats Grid */}
            <WeatherStatsGrid
              current={forecast.current}
              daily={forecast.daily}
              speedUnit={speedUnit}
              tempUnit={tempUnit}
              hourlyVisibility={forecast.hourly.visibility}
              hourlyDewPoint={forecast.hourly.dew_point_2m}
            />

            {/* Weather Intelligence & Recommendations Section */}
            <PlanningInsightsSection
              current={forecast.current}
              daily={forecast.daily}
            />

            {/* 24-Hour Hourly Forecast Section */}
            <HourlyForecastSection
              hourly={forecast.hourly}
              tempUnit={tempUnit}
            />

            {/* 7-Day Daily Outlook Section */}
            <DailyForecastSection
              daily={forecast.daily}
              tempUnit={tempUnit}
              speedUnit={speedUnit}
            />
          </div>
        ) : null}
      </main>

      {/* Drawer for Saved Locations */}
      <SavedCitiesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedLocations={savedLocations}
        currentLocation={currentLocation}
        onSelectLocation={(loc) => loadWeatherData(loc)}
        onRemoveLocation={removeSavedLocation}
        onAddCurrentLocation={toggleSaveCurrentLocation}
      />

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-blue-600" />
            <span className="font-bold text-slate-700">Weather Intelligence</span>
            <span>—</span>
            <span>Open-Meteo Public APIs</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 font-semibold">
            <span>No API Keys Required</span>
            <span>•</span>
            <span>Real-time Global Geocoding & Forecasts</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
