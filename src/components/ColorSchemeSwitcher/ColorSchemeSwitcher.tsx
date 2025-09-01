import { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

export const ColorSchemeSwitcher = () => {
    const [isDark, setIsDark] = useState(() => {
        // Check if user has a saved preference, otherwise use system preference
        const saved = localStorage.getItem('color-scheme');
        if (saved) {
            return saved === 'dark';
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        // Apply the color scheme to the document
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.documentElement.style.colorScheme = 'dark';
            localStorage.setItem('color-scheme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            document.documentElement.style.colorScheme = 'light';
            localStorage.setItem('color-scheme', 'light');
        }
    }, [isDark]);

    const toggleColorScheme = () => {
        setIsDark(!isDark);
    };

    return (
        <button 
            className="color-scheme-switcher"
            onClick={toggleColorScheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
            {isDark ? <FaSun /> : <FaMoon />}
        </button>
    );
};
