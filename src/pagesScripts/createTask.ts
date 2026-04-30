import type { $ZodIssue } from "zod/v4/core";
import { taskSchema } from "../shared/validator";
import TaskService from "../service/taskService";

async function handleFormSubmit(ev: Event) {
  ev.preventDefault();

  // Extract form data
  const form = ev.target as HTMLFormElement;
  const formData = new FormData(form);
  const taskData = Object.fromEntries(formData.entries());

  // -------------------------------------------------------- //

  const result = await taskSchema.safeParseAsync(taskData);

  if (!result.success) {
    const formattedErrors = formatZodError(result.error.issues);
    clearErrors();
    showErrors(formattedErrors);
    return;
  }

  // If validation is successful, send data to the server
  try {
    await TaskService.createTask(result.data);
    window.location.href = "/views/taskTable/index.html";
  } catch (error) {
    alert("Error submitting form:");
    form.reset();
  }
}

const form = document.getElementById("form") as HTMLFormElement;
form.addEventListener("submit", handleFormSubmit);

function showErrors(errors: Record<string, string>) {
  for (const field in errors) {
    const errorElement = document.querySelector(`[data-error="${field}"]`);

    const inputElement = document.querySelector(`[name="${field}"]`);

    if (errorElement) {
      errorElement.textContent = errors[field];
    }

    if (inputElement) {
      inputElement.classList.add("input-error");
    }
  }
}
function clearErrors() {
  document.querySelectorAll(".error-message").forEach((el) => {
    el.textContent = "";
  });

  document.querySelectorAll("input, textarea, select").forEach((el) => {
    el.classList.remove("input-error");
  });
}

function formatZodError(issues: $ZodIssue[]): Record<string, string> {
  const formattedErrors: Record<string, string> = {};

  for (const issue of issues) {
    const pathValue = issue.path[0];
    formattedErrors[pathValue.toString()] = issue.message;
  }
  return formattedErrors;
}
