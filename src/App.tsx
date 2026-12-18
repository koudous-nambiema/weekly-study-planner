import Header from "./Header";
import StudyToDoApp from "./StudyToDoApp";
import { ThemeProvider } from "./ThemeForApp";

const App = () => {
  
  return (
    <div>
      <ThemeProvider>
        <div><Header/></div>
        <div><StudyToDoApp/></div>
      </ThemeProvider>
    </div>
  )
}
export default App;