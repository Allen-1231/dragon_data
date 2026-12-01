import ThemeButton from "../themebutton/ThemeButton";
import './TopBar.css'

const TopBar = ({ theme, setTheme }) => {
  return (
    <div className="topbar">
      <h1>Dashboard</h1>
      <ThemeButton theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default TopBar;
















