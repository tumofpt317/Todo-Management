import { Row, Col } from "react-bootstrap";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onToggle, onEdit, onDelete }) {
  if (!tasks.length) {
    return null;
  }

  return (
    <Row className="g-4">
      {tasks.map((task) => (
        <Col key={task.id} xs={12} lg={6}>
          <TodoItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        </Col>
      ))}
    </Row>
  );
}
