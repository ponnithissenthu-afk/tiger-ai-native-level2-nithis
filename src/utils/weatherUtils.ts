import { PlanningInsight, ActivityRating, CurrentWeatherData, DailyWeatherData, TempUnit, SpeedUnit } from '../types';

export interface WeatherConditionInfo {
  code: number;
  label: string;
  description: string;
  iconName: 'Sun' | 'Moon' | 'CloudSun' | 'CloudMoon' | 'Cloud' | 'CloudFog' | 'CloudDrizzle' | 'CloudRain' | 'CloudSnow' | 'CloudLightning' | 'CloudHail';
  bgGradient: string;
  cardTheme: string;
}

export function getWeatherCondition(code: number, isDay: number = 1): WeatherConditionInfo {
  const day = isDay === 1;

  switch (code) {
    case 0:
      return {
        code,
        label: 'Clear Sky',
        description: day ? 'Sunny and clear conditions' : 'Clear night sky',
        iconName: day ? 'Sun' : 'Moon',
        bgGradient: day 
          ? 'from-sky-400 via-amber-200/40 to-blue-500' 
          : 'from-slate-900 via-indigo-950 to-slate-900',
        cardTheme: day ? 'bg-amber-500/10 border-amber-500/20 text-amber-900' : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-200'
      };
    case 1:
      return {
        code,
        label: 'Mainly Clear',
        description: 'Mostly sunny with few clouds',
        iconName: day ? 'CloudSun' : 'CloudMoon',
        bgGradient: day 
          ? 'from-sky-400 via-sky-300 to-blue-600' 
          : 'from-slate-900 via-slate-800 to-indigo-950',
        cardTheme: 'bg-sky-500/10 border-sky-500/20'
      };
    case 2:
      return {
        code,
        label: 'Partly Cloudy',
        description: 'Scattered clouds throughout the day',
        iconName: day ? 'CloudSun' : 'CloudMoon',
        bgGradient: day 
          ? 'from-blue-400 via-sky-200 to-slate-400' 
          : 'from-slate-900 via-slate-800 to-slate-900',
        cardTheme: 'bg-sky-500/10 border-sky-500/20'
      };
    case 3:
      return {
        code,
        label: 'Overcast',
        description: 'Dense cloud cover',
        iconName: 'Cloud',
        bgGradient: 'from-slate-500 via-gray-400 to-slate-600',
        cardTheme: 'bg-slate-500/10 border-slate-500/20'
      };
    case 45:
    case 48:
      return {
        code,
        label: 'Foggy',
        description: 'Visibility reduced due to fog/rime',
        iconName: 'CloudFog',
        bgGradient: 'from-zinc-500 via-slate-400 to-zinc-600',
        cardTheme: 'bg-zinc-500/10 border-zinc-500/20'
      };
    case 51:
    case 53:
    case 55:
      return {
        code,
        label: 'Drizzle',
        description: 'Light continuous drizzle',
        iconName: 'CloudDrizzle',
        bgGradient: 'from-cyan-600 via-slate-500 to-blue-700',
        cardTheme: 'bg-cyan-500/10 border-cyan-500/20'
      };
    case 56:
    case 57:
      return {
        code,
        label: 'Freezing Drizzle',
        description: 'Cold drizzle creating ice surfaces',
        iconName: 'CloudDrizzle',
        bgGradient: 'from-blue-600 via-cyan-500 to-slate-700',
        cardTheme: 'bg-cyan-500/10 border-cyan-500/20'
      };
    case 61:
    case 63:
    case 65:
      return {
        code,
        label: code === 61 ? 'Light Rain' : code === 63 ? 'Moderate Rain' : 'Heavy Rain',
        description: 'Rainy conditions expected',
        iconName: 'CloudRain',
        bgGradient: 'from-blue-700 via-slate-600 to-cyan-800',
        cardTheme: 'bg-blue-500/10 border-blue-500/20'
      };
    case 66:
    case 67:
      return {
        code,
        label: 'Freezing Rain',
        description: 'Freezing rain with icy conditions',
        iconName: 'CloudRain',
        bgGradient: 'from-sky-700 via-blue-800 to-slate-800',
        cardTheme: 'bg-sky-500/10 border-sky-500/20'
      };
    case 71:
    case 73:
    case 75:
    case 77:
      return {
        code,
        label: code === 71 ? 'Light Snow' : code === 73 ? 'Snowfall' : 'Heavy Snow',
        description: 'Snow accumulation likely',
        iconName: 'CloudSnow',
        bgGradient: 'from-indigo-400 via-slate-300 to-sky-500',
        cardTheme: 'bg-indigo-500/10 border-indigo-500/20'
      };
    case 80:
    case 81:
    case 82:
      return {
        code,
        label: 'Rain Showers',
        description: 'Intermittent heavy rain showers',
        iconName: 'CloudRain',
        bgGradient: 'from-cyan-700 via-blue-800 to-slate-700',
        cardTheme: 'bg-cyan-500/10 border-cyan-500/20'
      };
    case 85:
    case 86:
      return {
        code,
        label: 'Snow Showers',
        description: 'Passing snow flurries',
        iconName: 'CloudSnow',
        bgGradient: 'from-sky-600 via-indigo-600 to-slate-700',
        cardTheme: 'bg-sky-500/10 border-sky-500/20'
      };
    case 95:
    case 96:
    case 99:
      return {
        code,
        label: 'Thunderstorm',
        description: 'Stormy weather with lightning and hail potential',
        iconName: 'CloudLightning',
        bgGradient: 'from-purple-900 via-slate-900 to-indigo-900',
        cardTheme: 'bg-purple-500/10 border-purple-500/20'
      };
    default:
      return {
        code,
        label: 'Variable Weather',
        description: 'Changing meteorological conditions',
        iconName: 'Cloud',
        bgGradient: 'from-sky-500 to-blue-700',
        cardTheme: 'bg-blue-500/10 border-blue-500/20'
      };
  }
}

// Unit Converters
export function formatTemp(celsius: number, unit: TempUnit): string {
  if (isNaN(celsius)) return '--';
  const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
}

export function formatSpeed(kmh: number, unit: SpeedUnit): string {
  if (isNaN(kmh)) return '--';
  if (unit === 'mph') {
    return `${Math.round(kmh * 0.621371)} mph`;
  } else if (unit === 'ms') {
    return `${(kmh / 3.6).toFixed(1)} m/s`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function getWindDirectionLabel(deg: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((deg % 360) / 22.5);
  return directions[index % 16];
}

export function getUvCategory(uv: number): { level: string; color: string; advice: string } {
  if (uv <= 2) {
    return { level: 'Low', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', advice: 'Minimal sun protection needed.' };
  } else if (uv <= 5) {
    return { level: 'Moderate', color: 'text-amber-600 bg-amber-50 border-amber-200', advice: 'Wear sunglasses & hat during midday.' };
  } else if (uv <= 7) {
    return { level: 'High', color: 'text-orange-600 bg-orange-50 border-orange-200', advice: 'Apply SPF 30+ sunscreen. Seek shade 11am-4pm.' };
  } else if (uv <= 10) {
    return { level: 'Very High', color: 'text-red-600 bg-red-50 border-red-200', advice: 'Extra protection required. Avoid peak sun hours.' };
  } else {
    return { level: 'Extreme', color: 'text-purple-600 bg-purple-50 border-purple-200', advice: 'Avoid outdoor sun exposure if possible!' };
  }
}

export function getHumidityLabel(humidity: number): string {
  if (humidity < 30) return 'Dry Air';
  if (humidity <= 60) return 'Comfortable';
  if (humidity <= 80) return 'Humid';
  return 'Very Muggy';
}

// Weather Intelligence & Recommendation Engine
export function generatePlanningInsights(
  current: CurrentWeatherData,
  daily: DailyWeatherData
): PlanningInsight[] {
  const insights: PlanningInsight[] = [];
  const tempC = current.temperature_2m;
  const precipProb = daily.precipitation_probability_max?.[0] || 0;
  const precipSum = daily.precipitation_sum?.[0] || 0;
  const windGusts = current.wind_gusts_10m || current.wind_speed_10m;
  const uvIndex = current.uv_index;

  // Rain / Umbrella Insight
  if (precipProb > 40 || precipSum > 0.5 || [51,53,55,61,63,65,80,81,82,95].includes(current.weather_code)) {
    insights.push({
      id: 'umbrella',
      title: 'Umbrella Alert',
      description: `Precipitation chance is ${precipProb}%. Keep a compact umbrella or raincoat handy today.`,
      type: 'rain',
      severity: precipProb > 70 ? 'alert' : 'warning',
      icon: 'Umbrella'
    });
  } else {
    insights.push({
      id: 'clear-sky',
      title: 'Dry Conditions',
      description: 'Low likelihood of precipitation today. Great day for outdoor movement!',
      type: 'general',
      severity: 'success',
      icon: 'Sun'
    });
  }

  // Clothing Recommendation
  if (tempC <= 0) {
    insights.push({
      id: 'clothing-freezing',
      title: 'Winter Warmth Essential',
      description: 'Heavy insulated coat, beanie, thermal layers, and thermal gloves are strongly recommended.',
      type: 'clothing',
      severity: 'warning',
      icon: 'Shirt'
    });
  } else if (tempC <= 12) {
    insights.push({
      id: 'clothing-chilly',
      title: 'Cool Weather Layers',
      description: 'Opt for a jacket or sweater over a base layer. Evening temperatures will drop.',
      type: 'clothing',
      severity: 'info',
      icon: 'Shirt'
    });
  } else if (tempC <= 22) {
    insights.push({
      id: 'clothing-mild',
      title: 'Mild & Pleasant Outfit',
      description: 'Comfortable long sleeves or light sweatshirt with pants. Ideal outfit flexibility.',
      type: 'clothing',
      severity: 'success',
      icon: 'Shirt'
    });
  } else if (tempC <= 30) {
    insights.push({
      id: 'clothing-warm',
      title: 'Warm Summer Wear',
      description: 'Lightweight, breathable cotton or linen clothing. Stay hydrated throughout the day.',
      type: 'clothing',
      severity: 'info',
      icon: 'Shirt'
    });
  } else {
    insights.push({
      id: 'clothing-hot',
      title: 'Heat Protection Advice',
      description: 'Ultra-light breathable fabrics, wide-brim hat, and frequent water intake recommended.',
      type: 'clothing',
      severity: 'alert',
      icon: 'Shirt'
    });
  }

  // UV Sun Protection
  if (uvIndex >= 6) {
    insights.push({
      id: 'uv-alert',
      title: `High Sun Protection Needed (UV ${uvIndex})`,
      description: 'Broad spectrum SPF 30+ sunscreen, UV-blocking sunglasses, and head covering advisable.',
      type: 'uv',
      severity: uvIndex >= 8 ? 'alert' : 'warning',
      icon: 'SunDim'
    });
  }

  // Wind Warning
  if (windGusts >= 35) {
    insights.push({
      id: 'wind-alert',
      title: `Gusty Winds (${Math.round(windGusts)} km/h)`,
      description: 'Secure loose outdoor furniture and exercise extra caution if driving high-profile vehicles.',
      type: 'wind',
      severity: 'warning',
      icon: 'Wind'
    });
  }

  return insights;
}

// Compute activity suitability scores (0-100)
export function computeActivityRatings(
  current: CurrentWeatherData,
  daily: DailyWeatherData
): ActivityRating[] {
  const temp = current.temperature_2m;
  const precipProb = daily.precipitation_probability_max?.[0] || 0;
  const wind = current.wind_speed_10m;
  const uv = current.uv_index;
  const cloud = current.cloud_cover;

  // Helper score converter
  const getLabel = (score: number): ActivityRating['label'] => {
    if (score >= 85) return 'Ideal';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Moderate';
    if (score >= 30) return 'Poor';
    return 'Not Recommended';
  };

  // 1. Running & Jogging
  let runScore = 100;
  if (temp < 5 || temp > 28) runScore -= Math.abs(temp - 18) * 3;
  if (precipProb > 30) runScore -= precipProb * 0.6;
  if (wind > 25) runScore -= (wind - 25) * 2;
  runScore = Math.max(0, Math.min(100, Math.round(runScore)));

  // 2. Outdoor Dining & Picnic
  let picnicScore = 100;
  if (temp < 16 || temp > 30) picnicScore -= Math.abs(temp - 22) * 4;
  if (precipProb > 20) picnicScore -= precipProb * 0.8;
  if (wind > 20) picnicScore -= (wind - 20) * 3;
  picnicScore = Math.max(0, Math.min(100, Math.round(picnicScore)));

  // 3. Stargazing / Night Sky
  let skyScore = 100;
  skyScore -= cloud * 0.8;
  if (precipProb > 20) skyScore -= precipProb * 0.5;
  skyScore = Math.max(0, Math.min(100, Math.round(skyScore)));

  // 4. Laundry Drying
  let laundryScore = 100;
  if (precipProb > 25) laundryScore -= precipProb * 0.9;
  if (current.relative_humidity_2m > 70) laundryScore -= (current.relative_humidity_2m - 70) * 1.5;
  if (temp < 12) laundryScore -= (12 - temp) * 3;
  if (wind > 10 && wind < 35) laundryScore += 10; // mild breeze helps
  laundryScore = Math.max(0, Math.min(100, Math.round(laundryScore)));

  // 5. Gardening & Plant Care
  let gardenScore = 90;
  if (temp < 2 || temp > 36) gardenScore -= 40;
  if (wind > 35) gardenScore -= 30;
  if (precipProb > 60) gardenScore -= 20;
  gardenScore = Math.max(0, Math.min(100, Math.round(gardenScore)));

  return [
    {
      name: 'Outdoor Running',
      icon: 'Footprints',
      score: runScore,
      label: getLabel(runScore),
      reason: runScore >= 70 ? 'Comfortable temperature and dry paths' : 'Sub-optimal temps or rain chance'
    },
    {
      name: 'Outdoor Dining',
      icon: 'Utensils',
      score: picnicScore,
      label: getLabel(picnicScore),
      reason: picnicScore >= 70 ? 'Pleasant air and steady breeze' : 'Weather might be too chilly or damp'
    },
    {
      name: 'Stargazing Visibility',
      icon: 'Stars',
      score: skyScore,
      label: getLabel(skyScore),
      reason: skyScore >= 70 ? 'Clear sky conditions expected' : `${cloud}% cloud cover restricts view`
    },
    {
      name: 'Outdoor Laundry Drying',
      icon: 'SunMedium',
      score: laundryScore,
      label: getLabel(laundryScore),
      reason: laundryScore >= 70 ? 'Warm breeze will dry clothes quickly' : 'High humidity or rain risk'
    },
    {
      name: 'Gardening & Plants',
      icon: 'Sprout',
      score: gardenScore,
      label: getLabel(gardenScore),
      reason: gardenScore >= 70 ? 'Favorable soil & plant atmosphere' : 'Extreme thermal conditions'
    }
  ];
}

export function formatTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  } catch {
    return isoString;
  }
}

export function formatDayName(dateString: string, isTodayIndex: boolean = false): string {
  if (isTodayIndex) return 'Today';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  } catch {
    return dateString;
  }
}
