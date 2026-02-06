import React from "react";
import { motion } from "framer-motion";
import styles from "./Projects.module.css";
import projectsData from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <h2>My Projects</h2>
      <div className={styles.grid}>
        {projectsData.map((p) => (
          <motion.a
            key={p.id}
            href={p.link}
            target="_blank"
            className={styles.card}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={styles["card-inner"]}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
