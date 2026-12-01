
import { motion, useReducedMotion } from 'framer-motion';

import {
  ArrowUpRight,
  ArrowDown,
  GraduationCap,
  MapPin,
  GitBranch
} from 'lucide-react';

import '../styles/heroAnimation.css';

export default function Hero() {
  const reducedMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : 0.15,
        staggerChildren: reducedMotion ? 0 : 0.13
      }
    }
  };

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: 24
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.85,
        ease
      }
    }
  };

  const nameVariants = {
    hidden: {
      opacity: 0,
      y: '110%',
      rotate: 2
    },
    visible: {
      opacity: 1,
      y: '0%',
      rotate: 0,
      transition: {
        duration: reducedMotion ? 0 : 1.15,
        ease
      }
    }
  };

  return (
    <section id="home" className="hero">

      {/* HERO CONTENT */}

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial={reducedMotion ? false : 'hidden'}
        animate="visible"
      >

        {/* AVAILABILITY */}

        <motion.div
          className="availability glass"
          variants={revealVariants}
        >
          <span className="status-dot" />
          Open to internship opportunities
        </motion.div>

        {/* INTRODUCTION LABEL */}

        <motion.p
          className="hero-intro"
          variants={revealVariants}
        >
          HELLO, I'M
        </motion.p>

        {/* CINEMATIC NAME REVEAL */}

        <div className="hero-name-reveal">

          <motion.h1
            className="hero-name"
            variants={nameVariants}
          >
            HS Tejaswini<span>.</span>
          </motion.h1>

        </div>

        {/* TAGLINE */}

        <motion.h2
          className="hero-tagline"
          variants={revealVariants}
        >
          Curiosity meets <span>technology.</span>
        </motion.h2>

        {/* ANIMATED LIGHT LINE */}

        <motion.div
          className="hero-light-line"
          aria-hidden="true"
          initial={
            reducedMotion
              ? false
              : { scaleX: 0, opacity: 0 }
          }
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: reducedMotion ? 0 : 1.3,
            delay: reducedMotion ? 0 : 0.8,
            ease
          }}
        />

        {/* DESCRIPTION */}

        <motion.p
          className="hero-description"
          variants={revealVariants}
        >
          Final-year Computer Science and Engineering
          undergraduate at KLE Technological University,
          Hubballi.
        </motion.p>

        {/* ACADEMIC DETAILS */}

        <motion.div
          className="hero-details"
          variants={containerVariants}
        >

          <motion.div variants={revealVariants}>
            <GraduationCap size={19} />
            <span>Class of 2027</span>
          </motion.div>

          <motion.div variants={revealVariants}>
            <MapPin size={19} />
            <span>Karnataka, India</span>
          </motion.div>

        </motion.div>

        {/* ACTION BUTTONS */}

        <motion.div
          className="hero-actions"
          variants={containerVariants}
        >

          <motion.a
            href="#projects"
            className="primary-button"
            variants={revealVariants}
            whileHover={
              reducedMotion
                ? undefined
                : { y: -4 }
            }
            whileTap={
              reducedMotion
                ? undefined
                : { scale: 0.97 }
            }
          >
            Explore My Work
            <ArrowUpRight size={18} />
          </motion.a>

          <motion.a
            href="#about"
            className="secondary-button glass"
            variants={revealVariants}
            whileHover={
              reducedMotion
                ? undefined
                : { y: -4 }
            }
            whileTap={
              reducedMotion
                ? undefined
                : { scale: 0.97 }
            }
          >
            About Me
            <ArrowDown size={17} />
          </motion.a>

          <motion.a
            href="https://github.com/hstejaswini04"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button glass"
            aria-label="GitHub profile"
            variants={revealVariants}
            whileHover={
              reducedMotion
                ? undefined
                : { y: -4 }
            }
            whileTap={
              reducedMotion
                ? undefined
                : { scale: 0.95 }
            }
          >
            <GitBranch size={21} />
          </motion.a>

        </motion.div>

      </motion.div>

      {/* FLOATING GLASS SCULPTURE */}

      <motion.div
        className="sculpture-stage"
        aria-hidden="true"
        initial={
          reducedMotion
            ? false
            : {
                opacity: 0,
                scale: 0.88,
                y: 25
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        transition={{
          duration: reducedMotion ? 0 : 1.8,
          delay: reducedMotion ? 0 : 0.25,
          ease
        }}
        onPointerMove={(event) => {
          if (
            reducedMotion ||
            event.pointerType === 'touch'
          ) return;

          const rect =
            event.currentTarget.getBoundingClientRect();

          const x =
            (event.clientX - rect.left) /
            rect.width - 0.5;

          const y =
            (event.clientY - rect.top) /
            rect.height - 0.5;

          event.currentTarget.style.setProperty(
            '--tilt-x',
            `${-y * 12}deg`
          );

          event.currentTarget.style.setProperty(
            '--tilt-y',
            `${x * 12}deg`
          );
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty(
            '--tilt-x',
            '0deg'
          );

          event.currentTarget.style.setProperty(
            '--tilt-y',
            '0deg'
          );
        }}
      >

        <div className="sculpture-glow" />

        <div className="sculpture-orbit orbit-one" />

        <div className="sculpture-orbit orbit-two" />

        <div className="sculpture-tilt">

          <div className="glass-sculpture">

            <div className="sculpture-ring ring-one" />

            <div className="sculpture-ring ring-two" />

            <div className="sculpture-ring ring-three" />

            <div className="sculpture-core" />

          </div>

        </div>

        <div className="sculpture-shadow" />

        <p className="sculpture-caption">
          IMAGINE · EXPLORE · CREATE
        </p>

      </motion.div>

      {/* SCROLL INDICATOR */}

      <motion.a
        href="#about"
        className="scroll-indicator"
        initial={
          reducedMotion
            ? false
            : { opacity: 0 }
        }
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.8,
          delay: reducedMotion ? 0 : 1.7
        }}
      >

        <span>SCROLL TO DISCOVER</span>

        <ArrowDown
          size={17}
          className="hero-scroll-arrow"
        />

      </motion.a>

    </section>
  );
}
