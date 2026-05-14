import type { FilterType } from '../types';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'active', label: '未完了' },
  { value: 'completed', label: '完了済み' },
];

export function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <div className="flex items-center justify-between px-5 py-3 text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700/50">
      <span className="w-20 tabular-nums">
        {activeCount} 件残り
      </span>
      <div className="flex gap-0.5">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-2.5 py-1 rounded-lg transition-colors duration-150 ${
              filter === f.value
                ? 'text-violet-600 dark:text-violet-400 font-semibold bg-violet-50 dark:bg-violet-500/10'
                : 'hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="w-20 text-right hover:text-red-400 dark:hover:text-red-400 disabled:opacity-0 disabled:pointer-events-none transition-all duration-150"
      >
        完了を削除
      </button>
    </div>
  );
}
