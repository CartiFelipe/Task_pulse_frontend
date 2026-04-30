import type Task from "../../shared/types/task";

export default function isTask(obj: unknown): obj is Task {
  return (
    typeof obj === "object" &&
    obj !== null &&
    "title" in obj &&
    typeof obj.title === "string" &&
    "description" in obj &&
    typeof obj.description === "string" &&
    "status" in obj &&
    typeof obj.status === "string" &&
    "priority" in obj &&
    typeof obj.priority === "string"
  );
}
