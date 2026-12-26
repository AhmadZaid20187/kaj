"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteTask } from "@/actions/tasks";
import TaskForm from "@/components/tasks/TaskForm";
import TaskItem from "@/components/tasks/TaskItem";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";

// Used by the Tasks page and by a plan's page, which sets newTaskPlanId
export default function TasksManager({
  openTasks, doneTasks, doneCount, projects, plans, newTaskPlanId, today,
}) {
  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const projectById = new Map(projects.map((project) => [project.id, project]));
  const planById = new Map(plans.map((plan) => [plan.id, plan]));

  const sections = [
    { id: "open", title: "Open", count: openTasks.length, tasks: openTasks, empty: "No open tasks." },
    { id: "done", title: "Done", count: doneCount, tasks: doneTasks, empty: "No done tasks yet." },
  ];

  function openForm(task) {
    setToEdit(task);
    setIsFormOpen(true);
  }

  function openDelete(task) {
    setToDelete(task);
    setIsDeleteOpen(true);
  }

  return (
    <>
      <Button className="mt-4" onPress={() => openForm(null)}>
        <Plus aria-hidden="true" className="size-4" />
        Add task
      </Button>

      {openTasks.length + doneCount === 0 ? (
        <EmptyState title="No tasks yet" text="Add your first task to see it here." />
      ) : (
        sections.map(({ id, title, count, tasks, empty }) => (
          <section key={id} aria-labelledby={`${id}-heading`} className="mt-8">
            <h2 id={`${id}-heading`} className="text-lg font-semibold">
              {title} <span className="font-normal text-muted">{count}</span>
            </h2>
            {count > tasks.length && (
              <p className="text-sm text-muted">Only the latest {tasks.length} are shown.</p>
            )}
            {tasks.length === 0 ? (
              <p className="mt-3 text-sm text-muted">{empty}</p>
            ) : (
              <ul className="mt-3 flex flex-col gap-3">
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={{
                      ...task,
                      project: projectById.get(task.projectId),
                      plan: planById.get(task.planId),
                    }}
                    today={today}
                    onEdit={openForm}
                    onDelete={openDelete}
                  />
                ))}
              </ul>
            )}
          </section>
        ))
      )}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <TaskForm
              task={toEdit}
              projects={projects}
              plans={plans}
              newTaskPlanId={newTaskPlanId}
              onClose={() => setIsFormOpen(false)}
            />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete this task?"
        successText="Task deleted."
        onDelete={() => deleteTask(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          &quot;{toDelete?.title}&quot; will be deleted. You can&apos;t undo this.
        </p>
      </ConfirmDelete>
    </>
  );
}
