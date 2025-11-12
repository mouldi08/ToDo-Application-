import { useState } from 'react';

function AddTask({ onAddTask }) {
  const [description, setDescription] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = description.trim();

    if (!trimmed) {
      return;
    }

    onAddTask(trimmed);
    setDescription('');
  };

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What do you need to do?"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;

