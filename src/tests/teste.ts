interface validationIssue {
  origin: string;
  code: string;
  minimum: number;
  inclusive: boolean;
  message: string;
}
interface APIError {
  errorType: number;
  message: string;
  issues?: validationIssue[];
}

function isAPIError(error: any): error is APIError {
  try {
    const parsedError = JSON.parse(error.message) as APIError;
    return parsedError.errorType !== undefined;
  } catch (e) {
    return false;
  }
}

export async function safeFetch<t>(url: string, options?: RequestInit): Promise<t> {
  const res = await fetch(url, options);

  if (!res.ok) {
    const text = await res.text(); // útil pra debug
    throw new AppError(text);
  }

  return res.json() as Promise<t>;
}

async function createTask(task: Record<string, FormDataEntryValue>) {
  const createdTask = await safeFetch("http://localhost:3020/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return createdTask;
}

class AppError extends Error {
  public statusCode: number;
  public body?: APIError;

  constructor(message: string, statusCode = 400) {
    super(message);

    this.statusCode = statusCode;
    if (isAPIError(message)) {
      this.body = JSON.parse(message) as APIError;
    }
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

class APIError extends AppError implements APIError {
  public errorType: number;
  public message: string;

  constructor(errorType: number, message: string) {
    super(message);
    this.errorType = errorType;
    this.message = message;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

async function main() {
  const task = { title: "" };

  try {
    const createdTask = await createTask(task);
    console.log("Task criada com sucesso:", createdTask);
  } catch (e) {
    if (isAPIError(e)) {
      console.error(e.message);
    } else {
      console.error("Erro desconhecido:", e);
    }
  }
}

await main();
