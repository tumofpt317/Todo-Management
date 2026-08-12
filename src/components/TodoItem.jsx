import { Card, Badge, Button, Form } from "react-bootstrap";

const priorityVariant = {
  High: "danger",
  Medium: "warning",
  Low: "success",
};

export default function TodoItem({ task, onToggle, onEdit, onDelete }) {
  const today = new Date();
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && !task.completed && dueDate < new Date(today.toDateString());
  const daysRemaining = dueDate
    ? Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24))
    : null;
  const isDueSoon = !task.completed && dueDate && daysRemaining >= 0 && daysRemaining <= 2;

  const dueLabel = dueDate
    ? `Due ${dueDate.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })}`
    : "No due date";

  let statusBadge = "Pending";
  let statusVariant = "info";

  if (task.completed) {
    statusBadge = "Completed";
    statusVariant = "success";
  } else if (isOverdue) {
    statusBadge = "Overdue";
    statusVariant = "danger";
  } else if (isDueSoon) {
    statusBadge = "Due soon";
    statusVariant = "warning";
  }

  return (
    <Card className={`task-card h-100 ${isOverdue ? "task-overdue" : ""}`}>
      <Card.Body>
        <div className="d-flex align-items-start gap-3 mb-3">
          <Form.Check
            type="checkbox"
            id={`task-${task.id}`}
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            label=""
            aria-label={`Mark ${task.title} as completed`}
          />
          <div className="w-100">
            <div className="d-flex flex-column flex-md-row justify-content-between gap-3 align-items-start">
              <div>
                <h5 className={`task-title mb-2 ${task.completed ? "task-completed" : ""}`}>{task.title}</h5>
              </div>
              <div className="d-flex flex-wrap gap-2 align-items-center">
                <Badge bg={priorityVariant[task.priority] || "secondary"}>{task.priority}</Badge>
                <Badge bg="secondary">{task.category}</Badge>
              </div>
            </div>
            <p className={`task-description mb-3 ${task.completed ? "task-completed" : ""}`}>
              {task.description || "No description provided."}
            </p>
            <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between">
              <div className="d-flex flex-wrap gap-2 align-items-center">
                <Badge bg={statusVariant}>{statusBadge}</Badge>
                <span className="text-muted small">{dueLabel}</span>
              </div>
              <div className="task-actions d-flex flex-wrap gap-2">
                <Button variant="outline-primary" size="sm" onClick={() => onEdit(task)}>
                  Edit
                </Button>
                <Button variant="outline-danger" size="sm" onClick={() => onDelete(task)}>
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
