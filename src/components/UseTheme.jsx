import { useReducer } from "react";
import {themeReducer} from '../reducers/themeReducer'

export function UseTheme () {
    const [theme, dispatch] = useReducer(themeReducer, 'light');
    return (
      <div style={{
        padding: '20px',
        background: theme === 'dark' ? '#333' : '#fff',
        color: theme === 'dark' ? '#fff' : '#000'
      }}>
        <button onClick={() => dispatch({ payload: 'light' })}>
          ☀️ Светлая
        </button>
        <button onClick={() => dispatch({ payload: 'dark' })}>
          🌙 Тёмная
       </button>
       <p>Текущая тема: {theme}</p>
     </div>
    )
}
