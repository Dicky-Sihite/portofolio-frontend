"use client";
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
  <header>
    <nav className="navbar container">
      <div className="logo">Dicky<span> Sihite</span></div>
      
      <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
      </div>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <a href="#about" onClick={() => setIsOpen(false)}>About</a>
        <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
        <a href="https://drive.google.com/drive/folders/1IXbgtxq1bonVDTHMjDU5YI1RdKqFu6FR?usp=sharing" target="_blank" onClick={() => setIsOpen(false)}>Resume</a>
        <a href="#contact" className="nav-cta" onClick={() => setIsOpen(false)}> Contact →</a>
      </div>
    </nav>
  </header>
  );
}