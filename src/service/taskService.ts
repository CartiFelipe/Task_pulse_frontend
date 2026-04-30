import { safeFetch } from "../core/utils";
import type Task from "../shared/types/task";

export default class TaskService {
  static async createTask(task: Record<string, FormDataEntryValue>) {
    const createdTask = await safeFetch<Task>("http://localhost:3020/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });

    return createdTask;
  }
}
