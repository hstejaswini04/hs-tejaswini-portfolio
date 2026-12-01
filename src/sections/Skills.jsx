
import { motion, useReducedMotion } from 'framer-motion';

import {
  Code2,
  Layers,
  Brain,
  Database,
  ShieldCheck,
  Terminal
} from 'lucide-react';

import '../styles/skills.css';

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    description: 'Programming and problem-solving.',
    skills: [
      'C++',
      'Python',
      'Java',
      'JavaScript',
      'SQL'
    ]
  },
  {
    title: 'Software & Web Development',
    icon: Layers,
    description: 'Building applications and backend services.',
    skills: [
      'HTML',
      'CSS',
      'React',
      'Node.js',
      'Express.js',
      'Django',
      'FastAPI',
      'Streamlit',
      'REST APIs'
    ]
  },
  {
    title: 'Artificial Intelligence & ML',
    icon: Brain,
    description: 'Intelligent systems and applied research.',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'OpenCV',
      'YOLO',
      'LangGraph',
      'Hugging Face',
      'RAG'
    ]
  },
  {
    title: 'Databases & Data Engineering',
    icon: Database,
    description: 'Data storage, processing and transformation.',
    skills: [
      'MySQL',
      'MongoDB',
      'Apache Hadoop',
      'Apache Hive',
      'Informatica IICS',
      'ETL'
    ]
  },
  {
    title: 'Networking & Security',
    icon: ShieldCheck,
    description: 'Secure communication and network applications.',
    skills: [
      'Computer Networks',
      'Network Security',
      'AES-256-GCM',
      'RSA',
      'SHA-256',
      'Tailscale'
    ]
  },
  {
    title: 'Tools & CS Fundamentals',
    icon: Terminal,
    description: 'Engineering fundamentals and development tools.',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Linux',
      'VS Code',
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Software Testing'
    ]
  }
];

export default function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="skills" className="skills-section">

      <div className="section-heading">

        <p className="section-label">
          02 / TECHNICAL SKILLS
        </p>

        <h2>My technical toolkit.</h2>

        <p className="skills-introduction">
          Technologies, frameworks and computer science
          fundamentals that support my development
          experience, academic projects and research.
        </p>

      </div>

      <div className="skills-grid">

        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              key={group.title}
              className="skill-card glass"
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: reducedMotion ? 0 : index * 0.08
              }}
            >

              <div className="skill-card-top">

                <div className="skill-icon">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>

              </div>

              <h3>{group.title}</h3>

              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-divider" />

              <div className="skill-tags">

                {group.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

            </motion.article>
          );
        })}

      </div>

    </section>
  );
}
