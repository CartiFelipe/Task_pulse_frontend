import TaskService from "../service/taskService";

type formDataEntry = [string, FormDataEntryValue];

async function handleFormSubmit(ev: Event) {
  ev.preventDefault();
  const form = ev.target as HTMLFormElement;
  const formData = new FormData(form);
  const inputs: formDataEntry[] = [];

  for (const [key, value] of formData.entries()) {
    const formDataEntry: formDataEntry = [key, value];
    inputs.push(formDataEntry);
  }

  const taskData: Record<string, FormDataEntryValue> = {};
  for (const [key, value] of inputs) {
    taskData[key] = value;
  }

  try {
    await TaskService.createTask(taskData);
    window.location.href = `/views/taskTable/index.html`;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error creating task:", error.message);
    }
    alert("An error occurred while creating the task. Please try again.");
  }
}

const form = document.getElementById("form") as HTMLFormElement;
form.addEventListener("submit", handleFormSubmit);
