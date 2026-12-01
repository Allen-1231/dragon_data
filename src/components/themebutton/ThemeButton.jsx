import { Sun, Moon } from 'lucide-react';
import './ThemeButton.css';

const ThemeButton = ({ theme, setTheme }) => {

    return (
        <button className="theme-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={30} /> : <Moon size={30} />}
        </button>
    );
};

export default ThemeButton;