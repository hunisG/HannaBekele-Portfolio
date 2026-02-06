import React from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import profile from "../../assets/images/profile.png"; 

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.text}>
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I’m Hanna Bekele
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Full Stack Web Developer
        </motion.p>
      </div>
      <motion.div
        className={styles.profile}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 1 }}
      >
        <img src={profile} alt="Hanna Bekele" />
      </motion.div>
    </section>
  );
}
