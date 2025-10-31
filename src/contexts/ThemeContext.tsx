import { createContext, useContext, useEffect, useState } from 'react';

interface ThemeState {
    theme: 'light' | 'dim' | 'dark';
}

interface ThemeContextType {
    theme: ThemeState['theme'];
    setTheme: (theme: ThemeState['theme']) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const initialState: ThemeState = {
    theme: 'light',
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState(initialState.theme);

    useEffect(() => {
        const observer = new MutationObserver((mutations) => {
            const bodyBgColor = document.body.style.backgroundColor;
            if(bodyBgColor === 'rgb(255, 255, 255)') {
                setTheme('light');
            } else if(bodyBgColor === 'rgb(21, 32, 43)') {
                setTheme('dim');
            } else {
                setTheme('dark');
            }
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            characterData: true
          })
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}