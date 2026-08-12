import { useState, useEffect, useRef } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const defaultForm = {
  title: "",
  description: "",
  dueDate: "",
  priority: "Medium",
  category: "Work",
};

export default function TodoForm({ show, onHide, onSave, editingTask }) {
  const [formData, setFormData] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  useEffect(() => {
    if (show) {
      setFormData(editingTask ? { ...defaultForm, ...editingTask } : defaultForm);
      setErrors({});
      setTimeout(() => {
        titleRef.current?.focus();
      }, 100);
    }
  }, [show, editingTask]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setErrors({ title: "Task title is required." });
      return;
    }

    onSave({
      ...formData,
      title: formData.title.trim(),
    });
  };

  const handleClose = () => {
    setErrors({});
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{editingTask ? "Edit Task" : "Create New Task"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form noValidate onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="taskTitle">
            <Form.Label>Task title</Form.Label>
            <Form.Control
              type="text"
              ref={titleRef}
              placeholder="What needs to be done?"
              value={formData.title}
              isInvalid={!!errors.title}
              onChange={(e) => handleChange("title", e.target.value)}
            />
            <Form.Control.Feedback type="invalid">
              {errors.title}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskDescription">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Add some details..."
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskDueDate">
            <Form.Label>Due Date</Form.Label>
            <Form.Control
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleChange("dueDate", e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskPriority">
            <Form.Label>Priority</Form.Label>
            <Form.Select
              value={formData.priority}
              onChange={(e) => handleChange("priority", e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="taskCategory">
            <Form.Label>Category</Form.Label>
            <Form.Select
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option value="Work">Work</option>
              <option value="Study">Study</option>
              <option value="Personal">Personal</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {editingTask ? "Save Changes" : "Create Task"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
