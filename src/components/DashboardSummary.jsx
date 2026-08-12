import { Row, Col, Card, ProgressBar } from "react-bootstrap";

const summaryItems = [
  { label: "Total Tasks", key: "total", icon: "📋", variant: "primary" },
  { label: "Pending", key: "pending", icon: "⏳", variant: "warning" },
  { label: "Completed", key: "completed", icon: "✅", variant: "success" },
  { label: "High Priority", key: "highPriority", icon: "🔥", variant: "danger" },
];

export default function DashboardSummary({ totalTasks, pendingTasks, completedTasks, highPriorityTasks }) {
  const percentComplete = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const values = {
    total: totalTasks,
    pending: pendingTasks,
    completed: completedTasks,
    highPriority: highPriorityTasks,
  };

  return (
    <div className="dashboard-summary mb-4">
      <Row className="g-3 summary-grid">
        {summaryItems.map((item) => (
          <Col key={item.key} xs={12} md={6} xl={3}>
            <Card className="summary-card h-100">
              <Card.Body>
                <div className="d-flex align-items-center justify-content-between gap-3">
                  <div>
                    <p className="summary-label mb-2">{item.label}</p>
                    <h2 className="summary-value mb-0">{values[item.key]}</h2>
                  </div>
                  <div className="summary-icon bg-light" style={{ color: item.variant === "danger" ? "#dc2626" : item.variant === "warning" ? "#f59e0b" : item.variant === "success" ? "#16a34a" : "#0d6efd" }}>
                    {item.icon}
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="summary-progress mt-3 shadow-sm">
        <Card.Body>
          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 mb-3">
            <div>
              <p className="text-muted mb-1">Progress</p>
              <p className="mb-0 fw-semibold">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </div>
            <div className="text-primary fw-semibold">{percentComplete}%</div>
          </div>
          <ProgressBar now={percentComplete} animated />
        </Card.Body>
      </Card>
    </div>
  );
}
