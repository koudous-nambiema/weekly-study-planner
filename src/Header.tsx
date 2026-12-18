import { useTheme } from "./ThemeForApp";

const Header = () => {
    const {isLight, toggleTheme} = useTheme()

    return (
        <nav className={`flex flex-row justify-between items-center gap-4 px-4 py-2 mb-2 ${isLight ? 'bg-cyan-300'
                : 'bg-zinc-950'
            }min-h-screen`}>
            <h1 className={`font-display ${isLight ? 'text-zinc-950' : 'text-cyan-300'} font-bold`}>
                Students' To-do App
            </h1>
            <button onClick={toggleTheme}
                className={`border ${isLight ?
                    'bg-white text-black border-black' :
                    'bg-black text-white border-white'
                    } w-md rounded rounded-full px-4 py-2`}
            >
                {
                    isLight ? <p className="font-body font-bold">Switch to dark mode</p> : <p className="font-body font-bold">Switch to light mode</p>
                }
            </button>
        </nav>

    )
}
export default Header