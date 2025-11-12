import { useEffect, useState } from 'react';

function Task({ task, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftDescription, setDraftDescription] = useState(task.description);

  useEffect(() => {
    setDraftDescription(task.description);
  }, [task.description]);

  const handleSave = () => {
    const trimmed = draftDescription.trim();

    if (!trimmed) {
      setDraftDescription(task.description);
      setIsEditing(false);
      return;
    }

    if (trimmed !== task.description) {
      onEdit(trimmed);
    }

    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setDraftDescription(task.description);
  };

  return (
    <div className={`task ${task.isDone ? 'task--done' : ''}`}>
      <label className="task__checkbox">
        <input type="checkbox" checked={task.isDone} onChange={onToggle} />
        <span>Done</span>
      </label>

      {isEditing ? (
        <div className="task__editor">
          <input
            type="text"
            value={draftDescription}
            onChange={(event) => setDraftDescription(event.target.value)}
            autoFocus
          />
          <div className="task__actions">
            <button type="button" onClick={handleSave}>
              Save
            </button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <span className="task__description">{task.description}</span>
          <div className="task__actions">
            <button type="button" onClick={() => setIsEditing(true)}>
              Edit
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Task;

