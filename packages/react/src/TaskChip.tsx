import { cn } from "./cn";

export type TaskStatus = "completed" | "failed" | "running" | "pending";

export interface TaskChipProps {
  taskId?: string;
  status?: TaskStatus | string;
  description: string;
  truncated?: boolean;
  className?: string;
}

/** Cyan-bordered task notification with a status pill. */
export function TaskChip({
  taskId,
  status,
  description,
  truncated,
  className,
}: TaskChipProps) {
  const key = status?.toLowerCase();
  const known = ["completed", "failed", "running", "pending"].includes(key ?? "");
  return (
    <div className={cn("noct-task", className)}>
      <div className="noct-task__meta">
        <span className="noct-task__kind">TASK</span>
        {taskId && <span className="noct-task__id">{taskId}</span>}
        {status && (
          <span
            className={cn(
              "noct-task__status",
              known && `noct-task__status--${key}`,
            )}
          >
            {status}
          </span>
        )}
      </div>
      <div className="noct-task__desc">{description}</div>
    </div>
  );
}
