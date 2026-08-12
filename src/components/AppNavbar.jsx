import { Navbar, Container, Button } from "react-bootstrap";

export default function AppNavbar({ onAddTask }) {
  return (
    <Navbar expand="lg" bg="white" className="shadow-sm rounded-4 mb-4">
      <Container fluid className="py-3 px-4">
        <div className="d-flex align-items-center gap-3">
          <div className="app-logo">
            <span>📝</span>
          </div>
          <div>
            <h1 className="mb-1 app-navbar-title">TaskFlow</h1>
            <p className="mb-0 text-muted app-navbar-subtitle">
              Organize your day, get things done.
            </p>
          </div>
        </div>
        <Button variant="primary" onClick={onAddTask}>
          + Add Task
        </Button>
      </Container>
    </Navbar>
  );
}
