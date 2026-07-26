import React from 'react';
import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Umbrella,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Footprints,
  Utensils,
  Stars,
  SunMedium,
  Sprout,
  Shirt,
  Compass,
  Search,
  MapPin,
  RefreshCw,
  Star,
  Check,
  AlertTriangle,
  X,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, className = 'w-6 h-6', size }) => {
  const iconProps = { className, ...(size ? { size } : {}) };

  switch (name) {
    case 'Sun': return <Sun {...iconProps} />;
    case 'Moon': return <Moon {...iconProps} />;
    case 'CloudSun': return <CloudSun {...iconProps} />;
    case 'CloudMoon': return <CloudMoon {...iconProps} />;
    case 'Cloud': return <Cloud {...iconProps} />;
    case 'CloudFog': return <CloudFog {...iconProps} />;
    case 'CloudDrizzle': return <CloudDrizzle {...iconProps} />;
    case 'CloudRain': return <CloudRain {...iconProps} />;
    case 'CloudSnow': return <CloudSnow {...iconProps} />;
    case 'CloudLightning': return <CloudLightning {...iconProps} />;
    case 'Umbrella': return <Umbrella {...iconProps} />;
    case 'Wind': return <Wind {...iconProps} />;
    case 'Thermometer': return <Thermometer {...iconProps} />;
    case 'Droplets': return <Droplets {...iconProps} />;
    case 'Eye': return <Eye {...iconProps} />;
    case 'Gauge': return <Gauge {...iconProps} />;
    case 'Sunrise': return <Sunrise {...iconProps} />;
    case 'Sunset': return <Sunset {...iconProps} />;
    case 'Footprints': return <Footprints {...iconProps} />;
    case 'Utensils': return <Utensils {...iconProps} />;
    case 'Stars': return <Stars {...iconProps} />;
    case 'SunMedium': return <SunMedium {...iconProps} />;
    case 'Sprout': return <Sprout {...iconProps} />;
    case 'Shirt': return <Shirt {...iconProps} />;
    case 'Compass': return <Compass {...iconProps} />;
    case 'Search': return <Search {...iconProps} />;
    case 'MapPin': return <MapPin {...iconProps} />;
    case 'RefreshCw': return <RefreshCw {...iconProps} />;
    case 'Star': return <Star {...iconProps} />;
    case 'Check': return <Check {...iconProps} />;
    case 'AlertTriangle': return <AlertTriangle {...iconProps} />;
    case 'X': return <X {...iconProps} />;
    case 'ChevronDown': return <ChevronDown {...iconProps} />;
    case 'ChevronUp': return <ChevronUp {...iconProps} />;
    case 'Info': return <Info {...iconProps} />;
    default: return <Cloud {...iconProps} />;
  }
};
