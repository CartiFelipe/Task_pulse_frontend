import type Task from "../shared/types/task";
function addTask(task: Task): void {
  const tbody = document.querySelector(".task-table tbody");

  if (!tbody) {
    throw new Error("tbody não encontrado");
  }

  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td data-label="Título">${task.title}</td>
    <td data-label="Descrição">${task.description}</td>
    <td data-label="Data">${task.createdAt}</td>
    <td data-label="Prioridade" class="priority ${task.priority.toLowerCase()}">
      ${task.priority}
    </td>
    <td data-label="Status" class="status ${task.status.toLowerCase()}">
      ${task.status}
    </td>
    <td data-label="Ações">
      <button class="btn-edit">Editar</button>
      <button class="btn-delete">Excluir</button>
    </td>
  `;

  tbody.appendChild(tr);
}

fetch("http://localhost:3020/tasks")
  .then((response) => response.json())
  .then((tasks: Task[]) => {
    tasks.forEach((task) => addTask(task));
  });
