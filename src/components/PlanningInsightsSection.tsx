import React from 'react';
import { Sparkles, CheckCircle2, AlertCircle, Info, ShieldAlert } from 'lucide-react';
import { CurrentWeatherData, DailyWeatherData } from '../types';
import { generatePlanningInsights, computeActivityRatings } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface PlanningInsightsSectionProps {
  current: CurrentWeatherData;
  daily: DailyWeatherData;
}

export const PlanningInsightsSection: React.FC<PlanningInsightsSectionProps> = ({
  current,
  daily
}) => {
  const insights = generatePlanningInsights(current, daily);
  const activities = computeActivityRatings(current, daily);

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'alert':
        return {
          cardBg: 'bg-red-50/80 border-red-200',
          iconBg: 'bg-red-600 text-white',
          textColor: 'text-red-900',
          IconComponent: ShieldAlert
        };
      case 'warning':
        return {
          cardBg: 'bg-amber-50/80 border-amber-200',
          iconBg: 'bg-amber-500 text-white',
          textColor: 'text-amber-900',
          IconComponent: AlertCircle
        };
      case 'success':
        return {
          cardBg: 'bg-emerald-50/80 border-emerald-200',
          iconBg: 'bg-emerald-600 text-white',
          textColor: 'text-emerald-900',
          IconComponent: CheckCircle2
        };
      default:
        return {
          cardBg: 'bg-blue-50/80 border-blue-200',
          iconBg: 'bg-blue-600 text-white',
          textColor: 'text-blue-900',
          IconComponent: Info
        };
    }
  };

  const getActivityBadgeColor = (label: string) => {
    switch (label) {
      case 'Ideal':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Good':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Moderate':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      default:
        return 'bg-rose-100 text-rose-800 border-rose-300';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-6">
        <div className="p-2 bg-blue-600 rounded-xl text-white shadow-xs">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            Weather Intelligence & Planning Recommendations
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Actionable insights, clothing advice, and outdoor activity suitability
          </p>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {insights.map((item) => {
          const style = getSeverityBadge(item.severity);
          const SeverityIcon = style.IconComponent;

          return (
            <div
              key={item.id}
              className={`p-4.5 rounded-2xl border ${style.cardBg} transition-all hover:scale-[1.01] flex items-start gap-3.5`}
            >
              <div className={`p-2.5 rounded-xl shrink-0 ${style.iconBg} shadow-xs`}>
                <WeatherIcon name={item.icon} className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-sm text-slate-800">
                  <span>{item.title}</span>
                  <SeverityIcon className="w-3.5 h-3.5 opacity-70 shrink-0" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Suitability Section */}
      <div className="pt-6 border-t border-slate-200">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Outdoor Activity Suitability Index
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {activities.map((act) => (
            <div
              key={act.name}
              className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 flex flex-col justify-between hover:border-blue-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-blue-100 text-blue-700 rounded-xl">
                    <WeatherIcon name={act.icon} className="w-4 h-4" />
                  </div>
                  <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full border ${getActivityBadgeColor(act.label)}`}>
                    {act.label}
                  </span>
                </div>
                <h5 className="text-xs font-bold text-slate-800">
                  {act.name}
                </h5>
                <p className="text-[11px] text-slate-500 font-medium mt-1 line-clamp-2">
                  {act.reason}
                </p>
              </div>

              {/* Progress bar */}
              <div className="mt-3">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold mb-1">
                  <span>Rating</span>
                  <span>{act.score}%</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      act.score >= 70 ? 'bg-emerald-500' : act.score >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${act.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
