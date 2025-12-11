import React from "react";
import Card from "./Card";

function TaskList({ tasks, onDeleteTask, onClearAll }) {
  return (
    <div className="container mt-4">
      <h3>Task List</h3>
      <div className="row">
        {tasks.map((task, index) => (
          <Card
            key={index}
            title={task.title}
            description={task.description}
            category={task.category}
          >
            <button
              className="btn btn-danger btn-sm mt-2"
              onClick={() => onDeleteTask(index)}
            >
              Delete
            </button>
          </Card>
        ))}
      </div>
      {tasks.length > 0 && (
        <button className="btn btn-warning mt-3" onClick={onClearAll}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default TaskList;

