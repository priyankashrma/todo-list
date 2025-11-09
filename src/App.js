import "./App.css";
import React, { useState, useEffect } from "react";
import data from "./data.js";
import edit from "./edit.svg";
import Modal from "./components/modal/Modal.js";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    dueDate: "",
  });

  useEffect(() => {
    setLoading(true);
    const savedData = JSON.parse(localStorage.getItem("todo"));
    if (savedData && savedData.length) {
      setTasks(savedData);
    } else {
      setTasks(data);
    }

    setLoading(false);
  }, []);

  const handleSubmit = () => {
    const newData = [...tasks, formData];
    setFormData(newData);
    localStorage.setItem("todo", JSON.stringify(newData));
  };

  return (
    <div className="App">
      <div className="container">
        <button onClick={() => setIsOpen(true)}>Add Task</button>
        {loading ? (
          "Loading"
        ) : (
          <div className="tasks">
            {tasks.map((task) => (
              <div className="task">
                <input type="checkbox" />
                <span>{task.title}</span>
                <button className="remove">X</button>
                <button onClick={() => setIsOpen(true)} className="edit">
                  edit
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          console.log(formData);
        }}
        title="Add Task"
      >
        <form onSubmit={handleSubmit}>
          <div className="title">
            <span>Title</span>
            <input
              type="text"
              name="title"
              placeholder="Title"
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
              }}
            />
          </div>
          <div className="description">
            <span>Description</span>
            <input
              type="text"
              name="description"
              placeholder="Description"
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
              }}
            />
          </div>
          <div className="category">
            <span>Category</span>
            <select
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
              }}
            >
              <option value="work">Work</option>
              <option value="personal">Personal</option>
            </select>
          </div>
          <div className="due-date">
            <span>Due Date</span>
            <input
              type="date"
              name="due-date"
              placeholder="Due Date"
              onChange={(e) => {
                setFormData({ ...formData, dueDate: e.target.value });
              }}
            />
          </div>
          <button type="submit">Add Task</button>
        </form>
      </Modal>
    </div>
  );
}

export default App;
