import { useTheme } from './hooks/useTheme';
import { useTodos } from './hooks/useTodos';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { TodoFilter } from './components/TodoFilter';

export default function App() {
  const { dark, toggleTheme } = useTheme();
  const {
    todos,
    totalCount,
    activeCount,
    completedCount,
    allCompleted,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
  } = useTodos();

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
      {/* Gradient background banner */}
      <div className="h-56 bg-gradient-to-tr from-violet-600 via-indigo-600 to-blue-500" />

      <main className="max-w-xl mx-auto px-4 -mt-44 pb-16">
        <Header dark={dark} onToggleTheme={toggleTheme} />

        <TodoInput
          onAdd={addTodo}
          allCompleted={allCompleted}
          hasTodos={totalCount > 0}
          onToggleAll={toggleAll}
        />

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
          <TodoList
            todos={todos}
            filter={filter}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        </div>

        <p className="mt-5 text-center text-xs text-slate-400 dark:text-slate-600">
          ダブルクリックでタスクを編集 • Enter で確定 • Escape でキャンセル
        </p>
      </main>
    </div>
  );
}
