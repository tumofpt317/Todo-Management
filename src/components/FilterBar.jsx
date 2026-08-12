import { Row, Col, Form, Button } from "react-bootstrap";

export default function FilterBar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  categoryFilter,
  onCategoryChange,
  sortOption,
  onSortChange,
  onClearFilters,
  hasActiveFilters,
}) {
  return (
    <div className="filter-bar bg-white rounded-4 shadow-sm p-4 mb-4">
      <Row className="g-3 align-items-end">
        <Col xs={12} lg={4}>
          <Form.Group controlId="searchTasks">
            <Form.Label className="d-none">Search tasks</Form.Label>
            <Form.Control
              type="search"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </Form.Group>
        </Col>

        <Col xs={12} sm={6} md={4} lg={2}>
          <Form.Group controlId="statusFilter">
            <Form.Label className="d-none">Status filter</Form.Label>
            <Form.Select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)}>
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6} md={4} lg={2}>
          <Form.Group controlId="priorityFilter">
            <Form.Label className="d-none">Priority filter</Form.Label>
            <Form.Select value={priorityFilter} onChange={(e) => onPriorityChange(e.target.value)}>
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6} md={4} lg={2}>
          <Form.Group controlId="categoryFilter">
            <Form.Label className="d-none">Category filter</Form.Label>
            <Form.Select value={categoryFilter} onChange={(e) => onCategoryChange(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Work">Work</option>
              <option value="Study">Study</option>
              <option value="Personal">Personal</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} sm={6} md={8} lg={2}>
          <Form.Group controlId="sortTasks">
            <Form.Label className="d-none">Sort tasks</Form.Label>
            <Form.Select value={sortOption} onChange={(e) => onSortChange(e.target.value)}>
              <option value="Newest">Newest</option>
              <option value="Oldest">Oldest</option>
              <option value="Due Date">Due Date</option>
              <option value="Priority">Priority</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col xs={12} md={4} lg={12} className="text-md-end">
          {hasActiveFilters && (
            <Button variant="outline-secondary" onClick={onClearFilters}>
              Clear Filters
            </Button>
          )}
        </Col>
      </Row>
    </div>
  );
}
