'use client';
import { formatMonthYear, formatWeekRange } from '../../lib/dateUtils';

export default function CalendarToolbar({ viewMode, onViewChange, currentDate, weekDates, onNavigate }) {
  const label = viewMode === 'week'
    ? formatWeekRange(weekDates)
    : formatMonthYear(currentDate);

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white flex-shrink-0">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onNavigate('prev')}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => onNavigate('today')}
          className="px-3 py-1 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Today
        </button>
        <button
          onClick={() => onNavigate('next')}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <span className="text-sm font-semibold text-gray-900 ml-1">{label}</span>
      </div>

      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => onViewChange('week')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            viewMode === 'week' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Week
        </button>
        <button
          onClick={() => onViewChange('month')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            viewMode === 'month' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Month
        </button>
      </div>
    </div>
  );
}
