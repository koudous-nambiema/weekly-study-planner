import { useTheme } from "./ThemeForApp";
import type { StudyTask } from "./types";

export interface TaskListProps {
  list: StudyTask[];
  onFinish: (taskId: string) => void;
}

export const TaskList = ({ list, onFinish }: TaskListProps) => {
  const { isLight } = useTheme();

  if (list.length === 0) {
    return (
      <main
        className={`p-4 text-center ${
          isLight
            ? "bg-cyan-300 font-bold text-zinc-800"
            : "bg-black text-cyan-400"
        }`}
      >
        <h2 className="m-4 p-2">No study tasks planned yet</h2>
      </main>
    );
  }

  return (
    <section
      className={`${
        isLight ? "bg-cyan-300" : "bg-zinc-800"
      } grid grid-cols-1 items-center justify-between gap-6 border md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}
    >
      {list.map((task) => (
        <article
          key={task.id}
          className={`m-4 grid items-center gap-4 rounded-md border p-6 text-center ${
            isLight
              ? "border-zinc-800 bg-cyan-300 hover:bg-cyan-600"
              : "border-cyan-800 bg-zinc-800 text-cyan-500 hover:bg-black hover:text-cyan-100"
          }`}
        >
          <h4 className="font-display font-bold">{task.title}</h4>
          <p className="text-sm">
            {task.startTime} - {task.endTime}
          </p>
          <p className="text-xs font-semibold">
            {task.isRecurring ? "Weekly" : "One-time"}
          </p>
          <button
            type="button"
            onClick={() => onFinish(task.id)}
            className={`rounded-full border px-2 py-2 text-center font-heading font-bold ${
              isLight
                ? "border-white bg-cyan-800 text-cyan-100"
                : "border-cyan-200 bg-gray-700 text-zinc-100"
            }`}
          >
            Mark as Finished
          </button>
        </article>
      ))}
    </section>
  );
};