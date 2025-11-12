import { useMemo, useState } from 'react';
import './App.css';
import AddTask from './AddTask';
import ListTask from './ListTask';

const FILTERS = {
  ALL: 'all',
  DONE: 'done',
  NOT_DONE: 'not_done',
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState(FILTERS.ALL);

  const addTask = (description) => {
    if (!description.trim()) {
      return;
    }

    setTasks((prev) => [
      ...prev,
      {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        description: description.trim(),
        isDone: false,
      },
    ]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  };

  const editTask = (id, description) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, description: description.trim() } : task
      )
    );
  };

  const filteredTasks = useMemo(() => {
    switch (activeFilter) {
      case FILTERS.DONE:
        return tasks.filter((task) => task.isDone);
      case FILTERS.NOT_DONE:
        return tasks.filter((task) => !task.isDone);
      default:
        return tasks;
    }
  }, [tasks, activeFilter]);

  return (
    <div className="app">
      <h1 className="app__title">Todo Application</h1>
      <AddTask onAddTask={addTask} />

      <div className="app__filters">
        <button
          type="button"
          className={activeFilter === FILTERS.ALL ? 'active' : ''}
          onClick={() => setActiveFilter(FILTERS.ALL)}
        >
          All
        </button>
        <button
          type="button"
          className={activeFilter === FILTERS.DONE ? 'active' : ''}
          onClick={() => setActiveFilter(FILTERS.DONE)}
        >
          Done
        </button>
        <button
          type="button"
          className={activeFilter === FILTERS.NOT_DONE ? 'active' : ''}
          onClick={() => setActiveFilter(FILTERS.NOT_DONE)}
        >
          Not Done
        </button>
      </div>

      <ListTask tasks={filteredTasks} onToggleTask={toggleTask} onEditTask={editTask} />
    </div>
  );
}

export default App;
