document.getElementById("create_task_button")?.addEventListener("click", (ev) => {
  ev.preventDefault();
  const form = document.querySelector(".form") as HTMLFormElement;
  const formData = new FormData(form);

  console.log(formData.values());
});
