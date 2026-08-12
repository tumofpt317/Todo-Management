import { useState, useEffect, useMemo } from "react";
import { Container } from "react-bootstrap";
import AppNavbar from "./components/AppNavbar";
import DashboardSummary from "./components/DashboardSummary";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import EmptyState from "./components/EmptyState";
import "./App.css";

const sampleTasks = [
  {
    id: 1,
    title: "Complete React assignment",
    description: "Finish CRUD and Local Storage",
    dueDate: "2026-08-15",
    priority: "High",
    category: "Study",
    completed: false,
    createdAt: "2026-08-12T10:30:00",
  },
  {
    id: 2,
    title: "Workout",
    description: "30 minutes running",
    dueDate: "2026-08-13",
    priority: "Medium",
    category: "Health",
    completed: false,
    createdAt: "2026-08-12T11:00:00",
  },
  {
    id: 3,
    title: "Buy groceries",
    description: "Milk, eggs and vegetables",
    dueDate: "2026-08-12",
    priority: "Low",
    category: "Personal",
    completed: true,
    createdAt: "2026-08-11T18:00:00",
  },
];

const priorityOrder = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return sampleTasks;
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOption, setSortOption] = useState("Newest");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTask, setDeleteTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter((task) => task.priority === "High").length;

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((task) =>
        statusFilter === "Completed" ? task.completed : !task.completed
      );
    }

    if (priorityFilter !== "All") {
      result = result.filter((task) => task.priority === priorityFilter);
    }

    if (categoryFilter !== "All") {
      result = result.filter((task) => task.category === categoryFilter);
    }

    return result.sort((a, b) => {
      if (sortOption === "Newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortOption === "Oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortOption === "Due Date") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (sortOption === "Priority") {
        return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
      }
      return 0;
    });
  }, [tasks, searchTerm, statusFilter, priorityFilter, categoryFilter, sortOption]);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id ? { ...task, ...taskData } : task
        )
      );
    } else {
      const newTask = {
        id: Date.now(),
        ...taskData,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }

    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setDeleteTask(null);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setPriorityFilter("All");
    setCategoryFilter("All");
    setSortOption("Newest");
  };

  const hasActiveFilters =
    searchTerm.trim() ||
    statusFilter !== "All" ||
    priorityFilter !== "All" ||
    categoryFilter !== "All";

  return (
    <div className="app-container">
      <AppNavbar onAddTask={handleAddTask} />
      <Container fluid>
        <DashboardSummary
          totalTasks={totalTasks}
          pendingTasks={pendingTasks}
          completedTasks={completedTasks}
          highPriorityTasks={highPriorityTasks}
        />

        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          sortOption={sortOption}
          onSortChange={setSortOption}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="task-counter mb-3">
          <p>
            Showing {filteredTasks.length} of {totalTasks} tasks
          </p>
        </div>

        {filteredTasks.length ? (
          <TodoList
            tasks={filteredTasks}
            onToggle={handleToggleTask}
            onEdit={handleEditTask}
            onDelete={setDeleteTask}
          />
        ) : (
          <EmptyState
            hasTasks={tasks.length > 0}
            onAddTask={handleAddTask}
            onClearFilters={handleClearFilters}
          />
        )}
      </Container>

      <TodoForm
        show={isFormOpen}
        onHide={() => setIsFormOpen(false)}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />

      <DeleteConfirmModal
        show={!!deleteTask}
        onHide={() => setDeleteTask(null)}
        onConfirm={handleDeleteTask}
        task={deleteTask}
      />
    </div>
  );
}
