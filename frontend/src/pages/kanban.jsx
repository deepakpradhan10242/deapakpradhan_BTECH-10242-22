import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";
import CreateTask from "../components/CreateTask";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import EditProfile from "../components/EditProfile";


const columns = [
  { id: "pending", title: "Pending" },
  { id: "in-progress", title: "In Progress" },
  { id: "completed", title: "Completed" }
];

export default function Kanban() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      console.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const newStatus = destination.droppableId;

    setTasks((prev) =>
      prev.map((task) =>
        task._id === draggableId
          ? { ...task, status: newStatus }
          : task
      )
    );

    try {
      await api.put(`/tasks/${draggableId}`, {
        status: newStatus
      });
    } catch {
      console.error("Failed to update task");
      fetchTasks();
    }
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };


  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-sm text-gray-500">
              Manage your tasks efficiently
            </p>
          </div>

          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="self-start md:self-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
          >
            Logout
          </button>
        </div>

        <EditProfile />

        <CreateTask onCreated={fetchTasks} />

        {loading ? (
          <div className="flex justify-center items-center mt-24">
            <div className="h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {columns.map((col) => {
                const columnTasks = tasks.filter(
                  (task) => task.status === col.id
                );

                return (
                  <Droppable key={col.id} droppableId={col.id}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="bg-gray-100 border rounded-lg p-4 min-h-[480px]"
                      >
                        <h2 className="font-semibold text-gray-700 mb-4 flex justify-between">
                          {col.title}
                          <span className="text-xs bg-gray-300 px-2 py-0.5 rounded">
                            {columnTasks.length}
                          </span>
                        </h2>

                        {columnTasks.length === 0 && (
                          <p className="text-sm text-gray-400 italic">
                            No tasks here
                          </p>
                        )}

                        {columnTasks.map((task, index) => (
                          <Draggable
                            key={task._id}
                            draggableId={task._id}
                            index={index}
                          >
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <TaskCard task={task} onDelete={handleDeleteTask} />

                              </div>
                            )}
                          </Draggable>
                        ))}

                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                );
              })}
            </div>
          </DragDropContext>
        )}
      </div>
    </div>
  );
}
