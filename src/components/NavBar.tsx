"use client";

import { useState } from "react";
import styles from "./NavBar.module.css";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.placeholder}></div>
      <div className={styles.logo}>H</div>

      <button
        className={`${styles.hamburger} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
      </button>

      <ul className={`${styles.navLinks} ${isOpen ? styles.showMenu : ""}`}>
        <li><a href="#welcome" onClick={handleLinkClick}>Welcome Home</a></li>
        <li><a href="#rules" onClick={handleLinkClick}>Rules & Amenities</a></li>
        <li><a href="#attractions" onClick={handleLinkClick}>Nearby Attractions</a></li>
        <li><a href="#reviews" onClick={handleLinkClick}>Reviews</a></li>
        <li><a href="#book" onClick={handleLinkClick}>Book Now</a></li>
      </ul>
    </nav>
  );
}
