import { useState, type KeyboardEvent } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
  allCompleted: boolean;
  hasTodos: boolean;
  onToggleAll: (completed: boolean) => void;
}

export function TodoInput({ onAdd, allCompleted, hasTodos, onToggleAll }: TodoInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="flex items-center gap-3 bg-white dark:bg-slate-800 rounded-2xl shadow-lg px-5 py-4 mb-4">
      {hasTodos && (
        <button
          onClick={() => onToggleAll(!allCompleted)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            allCompleted
              ? 'border-transparent bg-gradient-to-br from-violet-500 to-indigo-500'
              : 'border-slate-300 dark:border-slate-600 hover:border-violet-400 dark:hover:border-violet-500'
          }`}
          aria-label="すべて完了/未完了に切り替え"
        >
          {allCompleted && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      )}
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="何をする必要がありますか？"
        className="flex-1 bg-transparent text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 outline-none text-base"
        autoFocus
      />
      <button
        onClick={handleSubmit}
        disabled={!value.trim()}
        className="flex-shrink-0 px-4 py-1.5 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium rounded-xl transition-all duration-200 shadow-sm"
      >
        追加
      </button>
    </div>
  );
}
