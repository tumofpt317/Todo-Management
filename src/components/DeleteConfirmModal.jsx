import { Modal, Button } from "react-bootstrap";

export default function DeleteConfirmModal({ show, onHide, onConfirm, task }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Delete Task?</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-2">Are you sure you want to delete</p>
        <p className="fw-semibold mb-3">"{task?.title}"?</p>
        <p className="text-muted mb-0">This action cannot be undone.</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="danger" onClick={() => onConfirm(task?.id)}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
