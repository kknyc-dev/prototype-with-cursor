"use client";

import Link from "next/link";
import styles from './styles/home.module.css';
import { inter, bricolageGrotesque, outfit, gaegu } from './fonts';
import { useState } from 'react';

export default function Home() {
  const [isAnimating, setIsAnimating] = useState(false);

  // Add your prototypes to this array
  const prototypes = [
    {
      title: 'Getting started',
      description: 'How to create a prototype',
      path: '/prototypes/example'
    },
    {
      title: 'Confetti button',
      description: 'An interactive button that creates a colorful confetti explosion',
      path: '/prototypes/confetti-button'
    },
    // Add your new prototypes here like this:
    // {
    //   title: 'Your new prototype',
    //   description: 'A short description of what this prototype does',
    //   path: '/prototypes/my-new-prototype'
    // },
  ];

  const handleTrigger = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    // Matches the 4s duration in CSS
    setTimeout(() => setIsAnimating(false), 4000);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Film Grain Overlay */}
      <div className={styles.grainOverlay}></div>

      <div className={`${styles.container} ${inter.className}`}>
        <header className={styles.header}>
          <h1 className={`${styles.title} ${bricolageGrotesque.className}`}>
            <span 
              className={`${styles.nameTrigger} ${isAnimating ? styles.isAnimating : ''}`}
              onMouseEnter={handleTrigger}
            >
              ka<span className={styles.dotI}>i</span>’s
            </span> 
            {' '}
            <span className={styles.playWord}>
              pla<span className={`${styles.handDrawnLetter} ${isAnimating ? styles.isAnimating : ''}`}>y</span>gr<span className={`${styles.accentDot} ${isAnimating ? styles.isAnimating : ''}`}>o</span>und
            </span>
          </h1>
        </header>

        <main>
          <section className={styles.grid}>
            {/* Goes through the prototypes list (array) to create cards */}
            {prototypes.map((prototype, index) => (
              <Link 
                key={index}
                href={prototype.path} 
                className={`${styles.card} ${outfit.className}`}
              >
                {/* Playground Equipment Graphic */}
                <div className={styles.equipmentContainer}>
                  {index === 0 ? (
                    /* Swing Graphic */
                    <svg viewBox="0 0 100 100" className={styles.equipment}>
                      <line x1="30" y1="0" x2="30" y2="70" stroke="currentColor" strokeWidth="4" />
                      <line x1="70" y1="0" x2="70" y2="70" stroke="currentColor" strokeWidth="4" />
                      <rect x="20" y="70" width="60" height="8" rx="4" fill="currentColor" />
                    </svg>
                  ) : (
                    /* Seesaw Graphic */
                    <svg viewBox="0 0 100 100" className={styles.equipment}>
                      <path d="M40,80 L50,60 L60,80 Z" fill="currentColor" />
                      <line x1="10" y1="65" x2="90" y2="65" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className={styles.seesawBoard} />
                    </svg>
                  )}
                </div>

                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{prototype.title}</h3>
                  <p className={styles.cardDescription}>{prototype.description}</p>
                </div>
              </Link>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}
