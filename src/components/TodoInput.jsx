import React, { useState } from 'react';

function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    onAdd(text.trim(), priority);
    setText('');
    setPriority('medium');
  };

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <div className="input-wrapper">
          <span className="input-icon">✏️</span>
          <input
            type="text"
            className="todo-text-input"
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <select
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
        <button type="submit" className="add-btn">
          <span>Add Task</span>
          <span className="btn-icon">+</span>
        </button>
      </div>
    </form>
  );
}

export default TodoInput;
