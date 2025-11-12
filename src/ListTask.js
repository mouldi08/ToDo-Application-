import Task from './Task';

function ListTask({ tasks, onToggleTask, onEditTask }) {
  if (!tasks.length) {
    return <p className="task-list__empty">No tasks to display.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <Task
            task={task}
            onToggle={() => onToggleTask(task.id)}
            onEdit={(description) => onEditTask(task.id, description)}
          />
        </li>
      ))}
    </ul>
  );
}

export default ListTask;

