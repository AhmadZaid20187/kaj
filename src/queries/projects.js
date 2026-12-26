import "server-only";
import { PROJECT_COLLATION, getProjectsCollection } from "@/lib/projects-db";
import { requireUser } from "@/lib/session";

// All of the signed-in user's projects, A to Z
export async function getProjects() {
  const { id: userId } = await requireUser();
  const collection = await getProjectsCollection();
  const projects = await collection
    .find({ userId })
    .collation(PROJECT_COLLATION) // same as the index, so MongoDB can use it
    .sort({ name: 1 })
    .toArray();

  // Plain values only, so they can be passed to client components
  return projects.map(({ _id, name, icon, color }) => ({ id: _id.toString(), name, icon, color }));
}
