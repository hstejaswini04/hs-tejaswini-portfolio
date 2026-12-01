
import { motion, useReducedMotion } from 'framer-motion';
import '../styles/about.css';

const interests = [
  'Software Engineering',
  'Full-Stack Development',
  'Generative AI & RAG',
  'Machine Learning',
  'Deep Learning & Computer Vision',
  'Network Security',
  'Applied Cryptography',
  'Data Engineering & ETL',
  'Cloud Computing'
];

const academics = [
  {
    score: '7.76',
    label: 'Bachelor of Engineering',
    institution: 'KLE Technological University, Hubballi',
    branch: 'Computer Science and Engineering',
    period: '2023 — 2027',
    type: 'CGPA / 10'
  },
  {
    score: '81%',
    label: 'Class XII',
    institution: 'Sir MV PU College, Davangere',
    branch: 'Pre-University Board, Karnataka',
    period: '',
    type: 'Percentage'
  },
  {
    score: '85.2%',
    label: 'Class X',
    institution: 'JSS Public School, Dharwad',
    branch: 'Central Board of Secondary Education (CBSE)',
    period: '',
    type: 'Percentage'
  }
];

export default function About() {
  const reducedMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.12,
        delayChildren: reducedMotion ? 0 : 0.05
      }
    }
  };

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: 25
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.8,
        ease
      }
    }
  };

  const headingVariants = {
    hidden: {
      opacity: 0,
      y: '100%'
    },
    visible: {
      opacity: 1,
      y: '0%',
      transition: {
        duration: reducedMotion ? 0 : 1,
        ease
      }
    }
  };

  const portraitVariants = {
    hidden: {
      opacity: 0,
      clipPath: 'inset(0% 0% 100% 0% round 20px)'
    },
    visible: {
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0% round 20px)',
      transition: {
        duration: reducedMotion ? 0 : 1.25,
        ease
      }
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.97
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reducedMotion ? 0 : 0.7,
        ease
      }
    }
  };

  const scrollReveal = {
    initial: reducedMotion ? false : 'hidden',
    whileInView: 'visible',
    viewport: {
      once: true,
      amount: 0.15
    }
  };

  return (
    <section id="about" className="about-section">

      {/* CINEMATIC SECTION HEADING */}

      <motion.div
        className="section-heading"
        variants={containerVariants}
        {...scrollReveal}
      >

        <motion.p
          className="section-label"
          variants={revealVariants}
        >
          01 / ABOUT ME
        </motion.p>

        <div className="about-heading-reveal">

          <motion.h2 variants={headingVariants}>
            Beyond the code.
          </motion.h2>

        </div>

        <motion.div
          className="about-heading-line"
          aria-hidden="true"
          initial={
            reducedMotion
              ? false
              : { scaleX: 0 }
          }
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 1.2,
            ease
          }}
        />

      </motion.div>

      {/* PERSONAL INTRODUCTION */}

      <div className="about-layout">

        {/* PORTRAIT */}

        <motion.div
          className="about-photo-wrapper"
          variants={containerVariants}
          {...scrollReveal}
        >

          <div className="about-photo-glow" />

          <motion.div
            className="about-photo-frame glass"
            variants={portraitVariants}
          >

            <img
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt="Portrait of HS Tejaswini"
              className="about-photo"
              loading="lazy"
            />

            <div
              className="about-photo-reflection"
              aria-hidden="true"
            />

          </motion.div>

          <motion.div
            className="about-photo-caption"
            variants={revealVariants}
          >

            <h3>HS Tejaswini</h3>

            <p>
              B.E. Computer Science & Engineering
            </p>

            <p>Class of 2027</p>

          </motion.div>

        </motion.div>

        {/* PERSONAL DESCRIPTION */}

        <motion.div
          className="about-content"
          variants={containerVariants}
          {...scrollReveal}
        >

          <motion.p
            className="about-eyebrow"
            variants={revealVariants}
          >
            A LITTLE ABOUT MYSELF
          </motion.p>

          <motion.h3
            className="about-title"
            variants={revealVariants}
          >
            A curious mind.
            <br />
            <span>A passion for building.</span>
          </motion.h3>

          <motion.p variants={revealVariants}>
            I'm a final-year Bachelor of Engineering student
            specializing in Computer Science and Engineering
            at KLE Technological University, Hubballi,
            graduating in 2027.
          </motion.p>

          <motion.p variants={revealVariants}>
            My technical foundation includes programming,
            data structures and algorithms, object-oriented
            programming, database management systems and
            computer networks.
          </motion.p>

          <motion.p variants={revealVariants}>
            Through academic projects and research, I have
            gained hands-on experience in full-stack
            development, artificial intelligence, machine
            learning, deep learning, data engineering,
            cryptography and network security.
          </motion.p>

          <motion.p variants={revealVariants}>
            I am passionate about solving real-world problems,
            developing reliable software solutions and
            continuously strengthening my technical expertise.
            I am currently seeking internship opportunities
            where I can apply my knowledge, contribute to
            meaningful projects and grow as an engineer.
          </motion.p>

        </motion.div>

      </div>

      {/* ACADEMIC BACKGROUND */}

      <div className="about-academics">

        <div
          className="about-divider"
          aria-hidden="true"
        />

        <motion.div
          className="about-subheading"
          variants={containerVariants}
          {...scrollReveal}
        >

          <motion.p
            className="about-eyebrow"
            variants={revealVariants}
          >
            ACADEMIC BACKGROUND
          </motion.p>

          <motion.h3 variants={revealVariants}>
            My educational journey.
          </motion.h3>

        </motion.div>

        <motion.div
          className="academic-grid"
          variants={containerVariants}
          {...scrollReveal}
        >

          {academics.map((academic) => (
            <motion.article
              className="academic-card glass"
              key={academic.label}
              variants={cardVariants}
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -5 }
              }
            >

              <div className="academic-score-row">

                <h4 className="academic-score">
                  {academic.score}
                </h4>

                <span className="academic-score-type">
                  {academic.type}
                </span>

              </div>

              <div className="academic-card-divider" />

              <h5>{academic.label}</h5>

              <p className="academic-institution">
                {academic.institution}
              </p>

              <p className="academic-branch">
                {academic.branch}
              </p>

              {academic.period && (
                <p className="academic-period">
                  {academic.period}
                </p>
              )}

            </motion.article>
          ))}

        </motion.div>

      </div>

      {/* TECHNICAL INTERESTS */}

      <div className="about-exploration">

        <div
          className="about-divider"
          aria-hidden="true"
        />

        <motion.div
          className="about-subheading"
          variants={containerVariants}
          {...scrollReveal}
        >

          <motion.p
            className="about-eyebrow"
            variants={revealVariants}
          >
            TECHNICAL INTERESTS & EXPLORATION
          </motion.p>

          <motion.h3 variants={revealVariants}>
            What drives my curiosity.
          </motion.h3>

        </motion.div>

        <motion.div
          className="about-interests"
          variants={containerVariants}
          {...scrollReveal}
        >

          {interests.map((interest) => (
            <motion.span
              key={interest}
              variants={cardVariants}
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -3 }
              }
            >
              {interest}
            </motion.span>
          ))}

        </motion.div>

      </div>

    </section>
  );
}
