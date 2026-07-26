import React from 'react';
import { X, MapPin, Trash2, Star, Plus } from 'lucide-react';
import { LocationInfo } from '../types';

interface SavedCitiesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedLocations: LocationInfo[];
  currentLocation: LocationInfo;
  onSelectLocation: (loc: LocationInfo) => void;
  onRemoveLocation: (loc: LocationInfo) => void;
  onAddCurrentLocation: () => void;
}

export const SavedCitiesDrawer: React.FC<SavedCitiesDrawerProps> = ({
  isOpen,
  onClose,
  savedLocations,
  currentLocation,
  onSelectLocation,
  onRemoveLocation,
  onAddCurrentLocation
}) => {
  if (!isOpen) return null;

  const isCurrentSaved = savedLocations.some(
    (loc) => loc.name.toLowerCase() === currentLocation.name.toLowerCase()
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-slate-200">
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <h3 className="text-lg font-bold text-slate-800">
              Saved Locations ({savedLocations.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pin Current Location Option */}
        <div className="p-4 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-slate-800">
                {currentLocation.name}
              </span>
            </div>
            {!isCurrentSaved ? (
              <button
                type="button"
                onClick={onAddCurrentLocation}
                className="px-3 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition-all flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Save City</span>
              </button>
            ) : (
              <span className="text-xs text-amber-600 font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                Saved
              </span>
            )}
          </div>
        </div>

        {/* Saved Locations List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {savedLocations.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <Star className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-600">
                No saved locations yet
              </p>
              <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto">
                Bookmark cities you frequently check for instant 1-click weather access.
              </p>
            </div>
          ) : (
            savedLocations.map((loc) => {
              const isSelected = loc.name.toLowerCase() === currentLocation.name.toLowerCase();

              return (
                <div
                  key={`${loc.name}-${loc.latitude}-${loc.longitude}`}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLocation(loc);
                      onClose();
                    }}
                    className="flex items-center gap-3 flex-1 text-left cursor-pointer"
                  >
                    <div className="p-2 bg-blue-100 rounded-xl text-blue-600">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-800">
                        {loc.name}
                      </div>
                      <div className="text-xs text-slate-500 font-medium">
                        {[loc.region, loc.country].filter(Boolean).join(', ')}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveLocation(loc)}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
