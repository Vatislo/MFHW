import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function AppAlt() {
  return (
    <ThemeProvider>
      <div style={{ padding: '20px' }}>
        <Header />
        <MainContent />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}

function Header() {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <h1>Заголовок</h1>
      <p>Текущая тема: {theme}</p>
    </>
  );
}

function MainContent() {
  const { theme } = useContext(ThemeContext);

  const styles = {
    background: theme === 'light' ? '#fff' : '#333',
    color: theme === 'light' ? '#000' : '#fff',
  };

  return (
    <div style={styles}>
      <p>Основной контент приложения</p>
      <button>Обычная кнопка</button>
    </div>
  );
}

function ThemeToggle() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Переключить тему
    </button>
  );
}
