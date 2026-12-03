import ThemeButton from "../themebutton/ThemeButton";
import './TopBar.css'

const TopBar = ({ theme, setTheme }) => {
  return (
    <div className="topbar">
      <h1 style={{ background: 'linear-gradient(90deg,#00d4ff,#7c3aed)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Dashboard</h1>
      <ThemeButton theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default TopBar;
















