export default interface Task {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "completed";
}
