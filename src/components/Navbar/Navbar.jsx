import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className={styles.nav}>
      <a href="#hero">Home</a>
      <a href="#projects">Projects</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
      <button onClick={toggleTheme} className={styles.themeBtn}>
        {dark ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
