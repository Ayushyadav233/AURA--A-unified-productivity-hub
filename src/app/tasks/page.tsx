import { TaskManager } from "@/components/todo/TaskManager";

export default function TasksPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-1000">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <p className="text-muted-foreground">Manage your daily priorities and workflow.</p>
      </div>
      <TaskManager />
    </div>
  );
}
