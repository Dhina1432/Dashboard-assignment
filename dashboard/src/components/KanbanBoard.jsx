import { useSelector, useDispatch } from "react-redux";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { moveTask } from "../store";
import { useState } from "react";
import AddTaskForm from "./AddTaskForm";

export default function KanbanBoard() {
  const dispatch = useDispatch();
  const [addingCol, setAddingCol] = useState(null);

  const defaultColumns = { "To Do": [], "In Progress": [], Done: [] };

  const { tasks, filter } = useSelector((s) => {
    const kanbanState = s.kanban || {};
    return {
      tasks: { ...defaultColumns, ...(kanbanState.tasks || {}) },
      filter: kanbanState.filter || { category: "All" },
    };
  });

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    dispatch(
      moveTask({
        sourceCol: source.droppableId,
        destCol: destination.droppableId,
        sourceIdx: source.index,
        destIdx: destination.index,
      })
    );
  };

  const applyFilter = (items = []) =>
    filter.category === "All"
      ? items
      : items.filter((t) => t.category === filter.category);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 overflow-x-auto">
        {Object.entries(tasks).map(([col, items]) => (
          <Droppable droppableId={col} key={col}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="bg-gray-50 rounded-2xl p-4 w-80 flex-shrink-0"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-semibold">{col}</h2>
                  <button
                    onClick={() => setAddingCol(col)}
                    className="text-purple-600 text-sm"
                  >
                    + Add
                  </button>
                </div>

                {applyFilter(items).map((task, index) => (
                  <Draggable
                    key={task.id}
                    draggableId={String(task.id)}
                    index={index}
                  >
                    {(p) => (
                      <div
                        ref={p.innerRef}
                        {...p.draggableProps}
                        {...p.dragHandleProps}
                        className="bg-white rounded-xl shadow p-4 mb-3"
                      >
                        <div className="font-semibold">{task.title}</div>
                        <p className="text-xs text-gray-500">
                          {task.description}
                        </p>
                        <div className="text-xs text-purple-600 mt-1">
                          {task.priority}
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}

                {addingCol === col && (
                  <AddTaskForm
                    column={col}
                    onClose={() => setAddingCol(null)}
                  />
                )}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
