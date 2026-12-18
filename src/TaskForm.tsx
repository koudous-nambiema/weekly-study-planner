import { useState, type ChangeEvent, type FormEvent } from "react";
import { useTheme } from "./ThemeForApp";

// 1. Exactement les 4 mêmes paramètres que addTask dans StudyToDoApp.tsx
export interface TaskFormProps {
  onAddTask: (
    title: string,
    startTime: string,
    endTime: string,
    isRecurring: boolean
  ) => void;
}

export const TaskForm = ({ onAddTask }: TaskFormProps) => {
  const [title, setTitle] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("08:00");
  const [endTime, setEndTime] = useState<string>("09:00");
  const [isRecurring, setIsRecurring] = useState<boolean>(false);

  const [formError, setFormError] = useState<string | null>(null);


  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if(formError !== null) setFormError(null);
  };

  const handleStartTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setStartTime(e.target.value);
    if (formError !== null) setFormError(null);
  };

  const handleEndTimeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEndTime(e.target.value);
    if (formError !== null) setFormError(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanedTitle = title.trim();
    if (cleanedTitle === "") {
      setFormError("Please enter a task title.");
      return;
    }

    if (!startTime || !endTime) {
      setFormError("Please select both a start time and an end time.");
      return;
    }

    if (endTime <= startTime) {
      setFormError("End time must be later than start time.");
      return;
    }

    // Everything is valid: clear error, send to parent, reset title and recurrence
    setFormError(null);
    onAddTask(cleanedTitle, startTime, endTime, isRecurring);
    setTitle("");
    setIsRecurring(false);
  };

  const {isLight} = useTheme()
  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between
        ${isLight?
        'border':
        'border border-white'
        } my-2 rounded-md sm:whitespace-nowrap sm:shrink-0`}
    >
      {formError !== null && (
        <p
          role="alert"
          className={`mt-2 px-4 text-center text-sm font-semibold ${isLight ? "text-red-700" : "text-red-400"
            }`}
        >
          {formError}
        </p>
      )}

      <input
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="Enter your task here..."
        className={`rounded-full border px-4 py-2 ${isLight? 
          ``:
          `border border-white text-white`
        }`}
      />

      <div>
        <label htmlFor="startTime" className={` mx-7 ${isLight
          ?``
          :`text-cyan-100`
        }`}>Start time</label>
        <input
          id="startTime"
          type="time"
          value={startTime}
          onChange={handleStartTimeChange}
          className={`rounded-full border px-4 py-2 ${isLight?
            'color-scheme:dark':
            'text-zinc-100'
          }`}
        />
      </div>

      <div>
        <label htmlFor="endTime" className={`mx-7 ${isLight
          ?``
          :`text-cyan-100`
        }`}>End time</label>
        <input
          id="endTime"
          type="time"
          value={endTime}
          min={startTime}
          onChange={handleEndTimeChange}
        className={`rounded-full border px-4 py-2
          ${isLight?'color-scheme:dark':'text-zinc-100'}`}
        />
      </div>

      <button
        type="button"
        onClick={() => setIsRecurring((prev) => !prev)}
        className={`font-display rounded-full border px-4 py-2 font-semibold ${
          isRecurring ? "bg-emerald-600 text-white" : "bg-gray-200 text-black"
        }`}
      >
        {isRecurring ? "Weekly Schedule (On)" : "One-time Task"}
      </button>

      <button type="submit" className="rounded-full bg-green-500 border px-4 py-2 font-bold font-display">
        Set task
      </button>
    </form>
  );
};