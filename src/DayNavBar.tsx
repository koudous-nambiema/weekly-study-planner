import type { DayOfWeek } from "./types";
import { useTheme } from "./ThemeForApp";

export interface DayNavBarProps {
    days: DayOfWeek[];
    selectedDay: DayOfWeek;
    onSelectDay: (day: DayOfWeek) => void;
}


export const DayNavBar = ({days, selectedDay, onSelectDay}: DayNavBarProps) => {
    
    const {isLight} = useTheme()

    return (
        <nav className={`grid grid-cols-3 justify-between gap-2 items-center font-bold 
            ${isLight?
            '':
            'bg-zinc-950 text-white'
        } border rounded-md p-2 lg:flex lg:flex-row lg:p-4 lg:m4`}>
            {
                days.map((theDay) => {
                    const isActive = theDay === selectedDay;
                    return (
                        <button
                            key={theDay}
                            type="button"
                            onClick={() => onSelectDay(theDay)}
                            className={`
                                ${isLight?
                                    `${isActive?
                                        'bg-zinc-700 text-cyan-400 border border-white rounded-md':
                                        ''
                                    }`:
                                    `${isActive?
                                        'bg-cyan-400 text-zinc-950 rounded-md border border-white':
                                    ''
                                    } font-display px-1 py-1.5 rounded-full whitespace-nowrap`
                                }
                                `}
                        >
                            {theDay}
                        </button>
                    )
                })
            }
        </nav>
    )
}