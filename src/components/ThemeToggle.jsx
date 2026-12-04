import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';

export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(() =>
        document.documentElement.classList.contains("dark")
    );


    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');

            setIsDarkMode(false);
            
        }else{
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDarkMode(true);
        }
    };

    return (
        <button onClick={toggleTheme} aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"} className={cn(
            "p-2 rounded-full transition-colors duration-300",
            "focus:outline-none",
            "bg-primary/10 text-primary",
            "hover:bg-primary/20"
        )}>
            {isDarkMode ? (
                <Sun className="h-6 w-6 text-yellow-300" />
            ) : (
                <Moon className="h-6 w-6 text-blue-300" />
            )}
        </button>
    );
};