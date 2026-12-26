"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { deleteProject } from "@/actions/projects";
import { useLanguage } from "@/components/language/LanguageProvider";
import ProjectForm from "@/components/projects/ProjectForm";
import ProjectIcon from "@/components/projects/ProjectIcon";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";

export default function ProjectsManager({ projects }) {
  const { t } = useLanguage();
  // What the modals show is kept apart from whether they are open, so the
  // content doesn't disappear during the closing animation
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function openForm(project) {
    setToEdit(project);
    setIsFormOpen(true);
  }

  function openDelete(project) {
    setToDelete(project);
    setIsDeleteOpen(true);
  }

  return (
    <>
      <Button className="mt-4" onPress={() => openForm(null)}>
        <Plus aria-hidden="true" className="size-4" />
        {t("Add project")}
      </Button>

      {projects.length === 0 ? (
        <EmptyState title={t("No projects yet")} text={t("Add one to group your tasks.")} />
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
              <ProjectIcon icon={project.icon} color={project.color} />
              <span className="min-w-0 flex-1 font-medium wrap-anywhere">{project.name}</span>
              <div className="flex">
                <Button
                  isIconOnly
                  size="sm"
                  variant="ghost"
                  aria-label={t("Edit {title}", { title: project.name })}
                  onPress={() => openForm(project)}
                >
                  <Pencil aria-hidden="true" className="size-4" />
                </Button>
                <Button
                  isIconOnly
                  size="sm"
                  variant="ghost"
                  aria-label={t("Delete {title}", { title: project.name })}
                  onPress={() => openDelete(project)}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger aria-label={t("Close")} />
            <ProjectForm project={toEdit} onClose={() => setIsFormOpen(false)} />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={t("Delete {title}?", { title: toDelete?.name ?? "" })}
        successText={t("Project deleted.")}
        onDelete={() => deleteProject(toDelete?.id)}
      >
        <p>{t("This project will be deleted. You can't undo this.")}</p>
      </ConfirmDelete>
    </>
  );
}
