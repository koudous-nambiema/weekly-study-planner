import { useEffect, useState } from "react";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";
import { FinishedTasks } from "./FinishedTasks";
import { useTheme } from "./ThemeForApp";
import type { StudyTask, DayOfWeek } from "./types";
import { DayNavBar } from "./DayNavBar";
import { getWeekStartId, resetTasksForNewWeek } from "./WeekUtils";


const DAYS_OF_WEEK: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Comparator for Array.prototype.sort:
function compareTasksByTime(a: StudyTask,b: StudyTask):number {
    const startComparison = a.startTime.localeCompare(b.startTime);
    if(startComparison !==0) {
        return startComparison;
    }
    // Tie-breaker: if two tasks start at the same time, the shorter/earlier-ending one comes first
    return a.endTime.localeCompare(b.endTime)
}

const StudyToDoApp = () => {

    const [selectedDay, setSelectedDay] = useState<DayOfWeek>(() => {
        const savedDay = localStorage.getItem("selected_day");
        if (savedDay !== null && DAYS_OF_WEEK.includes(savedDay as DayOfWeek)) {
            return savedDay as DayOfWeek;
        }
        return "Monday";
    });

    useEffect(() => {
        localStorage.setItem("selected_day", selectedDay);
    }, [selectedDay]);


    const [tasks, setTasks] = useState<StudyTask[]>(() => {
        const savedTasks = localStorage.getItem("weekly_study_tasks");

        if (savedTasks === null) {
            return [];
        }

        try {
            const parsed = JSON.parse(savedTasks);
            if (!Array.isArray(parsed)) {
                return [];
            }

            const currentWeek = getWeekStartId();
            const lastActiveWeek = localStorage.getItem("last_active_week");

            // Read-only check: reset only if a previous week was recorded and differs
            if (lastActiveWeek !== null && lastActiveWeek !== currentWeek) {
                return resetTasksForNewWeek(parsed as StudyTask[]);
            }

            return parsed as StudyTask[];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("weekly_study_tasks", JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem("last_active_week", getWeekStartId());
    }, []);


    function addTask(
        title: string,
        startTime: string,
        endTime: string,
        isRecurring: boolean
    ) {
        const cleanedTitle = title.trim();

        if(cleanedTitle === "") return;

        //We create a fiche 
        const newTask: StudyTask = {
            id: crypto.randomUUID(),
            title: cleanedTitle,
            day: selectedDay,
            startTime: startTime,
            endTime: endTime,
            isRecurring: isRecurring,
            isCompleted: false
        }
        
        //We add the fiche to the first list
        setTasks ((prevTasks) => [newTask,  ...prevTasks])
    }

    const toggleTaskCompletion = (taskId: string) => {
        setTasks((prevTasks) => 
            prevTasks.map((task) => {
                if (task.id === taskId) {
                    return {...task, isCompleted: !task.isCompleted};
                }
                return task;
            })
        )
    }

    const deleteTask = (taskId: string) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))
    }

    const activeTasks = tasks
        .filter ((task) => task.day === selectedDay && !task.isCompleted)
        .sort(compareTasksByTime);

    const finishedTasks = tasks
        .filter((task) => task.day === selectedDay && task.isCompleted)
        .sort(compareTasksByTime);
    
    const {isLight} = useTheme()

    return (
        <div className={`mx-2 ${isLight?'bg-cyan-100':'bg-zinc-800'}`}>
            <DayNavBar days={DAYS_OF_WEEK}
                selectedDay={selectedDay}
                onSelectDay={setSelectedDay}
            />
            <TaskForm onAddTask={addTask}/>
            <TaskList list={activeTasks} onFinish={toggleTaskCompletion}/>
            <FinishedTasks list={finishedTasks} onDelete={deleteTask} onUndo={toggleTaskCompletion}/>
        </div>
    )
}
export default StudyToDoApp;