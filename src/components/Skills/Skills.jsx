import React from "react";
import { motion } from "framer-motion";
import styles from "./Skills.module.css";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
} from "react-icons/fa";
import { SiExpress, SiFirebase, SiMysql } from "react-icons/si";

export default function Skills() {
  const skillGroups = [
    {
      title: "Frameworks & Tools",
      skills: [
        { name: "React", icon: <FaReact /> },
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express", icon: <SiExpress /> },
        { name: "Firebase", icon: <SiFirebase /> },
        { name: "Git & GitHub", icon: <FaGitAlt /> },
      ],
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", icon: <FaJsSquare /> },
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
      ],
    },
    {
      title: "Databases",
      skills: [{ name: "MySQL", icon: <SiMysql /> }],
    },
  ];

  return (
    <section id="skills" className={styles.skills}>
      <h2>Skills</h2>

      {skillGroups.map((group, index) => (
        <motion.div
          key={index}
          className={styles.group}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>{group.title}</h3>

          <div className={styles.grid}>
            {group.skills.map((skill, i) => (
              <div key={i} className={styles.card}>
                <span className={styles.icon}>{skill.icon}</span>
                <p>{skill.name}</p>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
