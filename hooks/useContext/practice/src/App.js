import React, { createContext, useState } from 'react';
import ChildA from './components/ChildA';
import './App.css';

// ✅ Step 1: create context OUTSIDE the component
export const ThemeContext = createContext();

function App() {
  // ✅ Step 2: create state to provide
  const [theme, setTheme] = useState('light');

  // ✅ Step 3: return Provider with value
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
     <div id="container" style={{backgroundColor: theme==='light'?'blue':'yellow'}}>
       <ChildA />
     </div>
    </ThemeContext.Provider>
  );
}

export default App;
