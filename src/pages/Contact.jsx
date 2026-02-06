import React, { useContext } from "react";
import { motion } from "framer-motion";
import styles from "./Contact.module.css";
import { ThemeContext } from "../context/ThemeContext";

export default function Contact() {
  const { dark } = useContext(ThemeContext);

  return (
    <section
      id="contact"
      className={`${styles.contact} ${dark ? styles.dark : ""}`}
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Contact Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        You can reach me directly at:{" "}
        <a href="mailto:hannawoinu@gmail.com" className={styles.email}>
          hannawoinu@gmail.com
        </a>
      </motion.p>
    </section>
  );
}
