import type { StudyTask } from "./types";

export function getWeekStartId (date: Date = new Date()): string {

    const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const dayOfWeek = current.getDay();

    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    current.setDate(current.getDate() + diffToMonday);

    const year = current.getFullYear();
    const month = String(current.getMonth() + 1).padStart(2, '0');

    const day = String(current.getDate()).padStart(2, "0");
    
    return `${year}-${month}-${day}`
}

export function resetTasksForNewWeek(tasks: StudyTask[]): StudyTask[] {
    return tasks
        .filter((task) => task.isRecurring || !task.isCompleted)
        .map((task) => (task.isRecurring? {...task, isCompleted: false}: task));
}
