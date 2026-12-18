import { useTheme } from "./ThemeForApp";
import type { StudyTask } from "./types";

export interface FinishedTasksProps {
  list: StudyTask[];
  onDelete: (taskId: string) => void;
  onUndo: (taskId: string) => void;
}

export const FinishedTasks = ({ list, onDelete, onUndo }: FinishedTasksProps) => {
  const { isLight } = useTheme();

  if (list.length === 0) {
    return (
      <h1
        className={`m-2 p-4 text-center font-display text-lg font-bold ${
          isLight ? "" : "text-lime-500"
        }`}
      >
        You haven't completed any task yet.
      </h1>
    );
  }

  return (
    <div>
      <h1
        className={`m-2 p-4 text-center font-display text-lg font-bold ${
          isLight ? "" : "text-lime-500"
        }`}
      >
        Congratulations, Tasks completed
      </h1>
      <section
        className={`${
          isLight ? "bg-lime-300" : "bg-lime-950"
        } grid grid-cols-1 items-center justify-between gap-6 border md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}
      >
        {list.map((task) => (
          <article
            key={task.id}
            className={`m-4 grid items-center gap-4 rounded-md border p-6 text-center ${
              isLight
                ? "border-zinc-800 bg-lime-300 hover:bg-cyan-600"
                : "border-cyan-800 bg-lime-800 text-cyan-500 hover:bg-black hover:text-cyan-100"
            }`}
          >
            <h4 className="font-display font-bold">{task.title}</h4>
            <p className="text-sm">
              {task.startTime} - {task.endTime}
              <span className="font-bold"> {task.isRecurring? 'Weekly': 'One-time'}</span>
            </p>
            <button
              type="button"
              onClick={() => onUndo(task.id)}
              className={`rounded-full border px-2 py-2 text-center font-heading font-bold ${
                isLight
                  ? "border-zinc-800 bg-white text-zinc-900 hover:bg-amber-200"
                  : "border-amber-400 bg-zinc-900 text-amber-300 hover:bg-amber-950"
              }`}
            >
              Undo task
            </button>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className={`rounded-full border px-2 py-2 text-center font-heading font-bold ${
                isLight
                  ? "border-white bg-red-700 text-white hover:bg-red-800"
                  : "border-red-400 bg-red-950 text-red-200 hover:bg-red-900"
              }`}
            >
              Delete
            </button>
          </article>
        ))}
      </section>
    </div>
  );
};