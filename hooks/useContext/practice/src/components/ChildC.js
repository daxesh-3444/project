import React, { useContext } from 'react';
import { ThemeContext } from '../App';

const ChildC = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  function toggletheme() {
  if (theme === 'light') 
    setTheme('dark');
else
    setTheme('light');
}


  return (
    <div>
    
      <button onClick={toggletheme} style={{backgroundColor: theme}} >
        change Theme
      </button>
    </div>
  );
};

export default ChildC;
