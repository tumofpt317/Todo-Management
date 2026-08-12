import { Card, Button } from "react-bootstrap";

export default function EmptyState({ hasTasks, onAddTask, onClearFilters }) {
  return (
    <Card className="empty-state-card text-center py-5 px-4">
      <Card.Body>
        <div className="mb-3 empty-icon">✓</div>
        <h4>{hasTasks ? "No matching tasks" : "No tasks yet"}</h4>
        <p className="text-muted mb-4">
          {hasTasks
            ? "Try changing your search or filters."
            : "You don't have any tasks. Create your first task and start organizing your day."}
        </p>
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          <Button variant="primary" onClick={onAddTask}>
            + Create Task
          </Button>
          {hasTasks && (
            <Button variant="outline-secondary" onClick={onClearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
