export type DayOfWeek = 
    | "Monday"
    |"Tuesday"
    |"Wednesday"
    |"Thursday"
    |"Friday"
    |"Saturday"
    |"Sunday";

export interface StudyTask {
    id: string;
    title: string;
    day: DayOfWeek;
    startTime: string;
    endTime: string;
    isRecurring: boolean;
    isCompleted: boolean;
}

/*   ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
 */