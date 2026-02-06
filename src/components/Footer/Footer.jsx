import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; {new Date().getFullYear()} Hanna Bekele. All rights reserved.
      </p>
      <div className={styles.socials}>
        <a href="https://github.com/hunisG" target="_blank">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/yourusername/" target="_blank">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
