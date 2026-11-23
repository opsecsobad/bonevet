import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "./Navbar.module.css";
import styles from './Navbar.module.css';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    
    return(
        
        <nav className={styles.navbar}>
            <h2 style={{ margin: 0 }}>
                React SPA
            </h2>
            
            <div>
                <NavLink to="/" className={{{ isActive }} => isActive ? `${styles.activeLinks}` : styles.link}>
                    Home
                </NavLink>
                
                <NavLink to="/about" className={{{ isActive }} => isActive ? `${styles.activeLinks}` : styles.link}>
                    About
                </NavLink>
                
                <NavLink to="/projects" className={{{ isActive }} => isActive ? `${styles.activeLinks}` : styles.link}>
                    Projects
                </NavLink>
            </div>
            
            <button onClick={toggleTheme} classname={styles.themeBtn}>
                {theme='light' ? 'Dark Mode' : 'Light Mode'}
            </button>
            
            
        </nav>
    )
    

}