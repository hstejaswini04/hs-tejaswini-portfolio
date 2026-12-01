
import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Brain,
  Layers,
  Database
} from 'lucide-react';

import { projects } from '../data/projects';
import ProjectGallery from '../components/ProjectGallery';
import ProjectCover from '../components/ProjectCover';

import '../styles/projects.css';

const categories = [
  'All Projects',
  'Software',
  'AI & ML',
  'Security',
  'Data Engineering'
];

const categoryIcons = {
  Software: Layers,
  'AI & ML': Brain,
  Security: ShieldCheck,
  'Data Engineering': Database
};

/* =================================
   TECHNOLOGY TAGS
================================= */

function TechnologyTags({ technologies = [] }) {
  return (
    <div className="project-technologies">

      {technologies.map((technology) => (
        <span
          className="project-tech-tag"
          key={technology}
        >
          {technology}
        </span>
      ))}

    </div>
  );
}

/* =================================
   EXTERNAL PROJECT LINKS
================================= */

function ProjectLinks({ links = [] }) {
  if (!links.length) return null;

  return (
    <div className="project-links">

      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          {link.label}
          <ArrowUpRight size={15} />
        </a>
      ))}

    </div>
  );
}

/* =================================
   PROJECT ARCHITECTURE
================================= */

function Architecture({ steps = [] }) {
  if (!steps.length) return null;

  return (
    <div className="architecture-panel glass">

      <div className="architecture-caption">
        SYSTEM WORKFLOW
      </div>

      <div className="architecture-flow">

        {steps.map((step, index) => (
          <div
            className="architecture-unit"
            key={`${step}-${index}`}
          >

            <div className="architecture-node">

              <span className="architecture-index">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span>{step}</span>

            </div>

            {index < steps.length - 1 && (
              <ArrowRight
                size={18}
                className="architecture-arrow"
              />
            )}

          </div>
        ))}

      </div>

    </div>
  );
}

/* =================================
   PROJECT CARD
================================= */

function ProjectCard({
  project,
  onSelect,
  index
}) {
  const reducedMotion = useReducedMotion();

  const Icon =
    categoryIcons[project.category] || Layers;

  return (
    <motion.article
      className="project-card glass"
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 22 }
      }
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.1
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        delay: reducedMotion
          ? 0
          : Math.min(index * 0.08, 0.24)
      }}
    >

      {/* NEW PROJECT COVER */}

      <ProjectCover project={project} />

      {/* PROJECT HEADER */}

      <div className="project-card-header">

        <div className="project-card-meta">

          <span className="project-number">
            {project.number}
          </span>

          <span className="project-type">
            {project.type}
          </span>

        </div>

        <div className="project-icon">
          <Icon
            size={23}
            strokeWidth={1.5}
          />
        </div>

      </div>

      {/* PROJECT INFORMATION */}

      <div className="project-card-content">

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-subtitle">
          {project.subtitle}
        </p>

        <p className="project-description">
          {project.description}
        </p>

        <TechnologyTags
          technologies={project.technologies}
        />

      </div>

      {/* PROJECT FOOTER */}

      <div className="project-footer">

        <button
          type="button"
          className="view-project-button"
          onClick={() => onSelect(project)}
        >
          View Project
          <ArrowRight size={17} />
        </button>

        <ProjectLinks links={project.links} />

      </div>

    </motion.article>
  );
}

/* =================================
   INDIVIDUAL PROJECT DETAILS
================================= */

function ProjectDetail({
  project,
  onBack
}) {
  const reducedMotion = useReducedMotion();

  const Icon =
    categoryIcons[project.category] || Layers;

  return (
    <motion.div
      className="project-detail glass"
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 15 }
      }
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.5
      }}
    >

      {/* BACK BUTTON */}

      <button
        type="button"
        className="back-project-button"
        onClick={onBack}
      >
        <ArrowLeft size={18} />
        Back to Projects
      </button>

      {/* PROJECT DETAIL HEADER */}

      <div className="project-detail-header">

        <div className="project-card-meta">

          <span className="project-number">
            {project.number}
          </span>

          <span className="project-type">
            {project.type}
          </span>

        </div>

        <div className="project-icon">
          <Icon
            size={25}
            strokeWidth={1.5}
          />
        </div>

      </div>

      <h3 className="project-detail-title">
        {project.title}
      </h3>

      <p className="project-subtitle">
        {project.subtitle}
      </p>

      <p className="project-detail-description">
        {project.description}
      </p>

      <TechnologyTags
        technologies={project.technologies}
      />

      {/* PROJECT METRICS */}

      {project.metrics?.length > 0 && (
        <div className="project-metrics">

          {project.metrics.map((metric) => (
            <div
              className="project-metric glass"
              key={metric.label}
            >

              <strong className="metric-value">
                {metric.value}
              </strong>

              <span className="metric-label">
                {metric.label}
              </span>

            </div>
          ))}

        </div>
      )}

      {/* SYSTEM ARCHITECTURE */}

      <Architecture
        steps={project.architecture}
      />

      {/* PROJECT DETAILS */}

      <div className="detail-content-grid">

        {/* KEY FEATURES */}

        {project.highlights?.length > 0 && (
          <div className="detail-section">

            <h4>Key Features</h4>

            <ul className="project-highlights">

              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  {highlight}
                </li>
              ))}

            </ul>

          </div>
        )}

        {/* CONTRIBUTION AND OUTCOME */}

        <div className="detail-section">

          {project.contribution && (
            <>

              <h4>My Contribution</h4>

              <p>
                {project.contribution}
              </p>

            </>
          )}

          {project.outcome && (
            <div className="project-outcome">

              <h4>Project Outcome</h4>

              <p>
                {project.outcome}
              </p>

            </div>
          )}

        </div>

      </div>

      {/* ADDITIONAL PROJECT NOTE */}

      {project.note && (
        <div className="project-note">
          {project.note}
        </div>
      )}

      {/* EXISTING PROJECT SCREENSHOTS */}

      <ProjectGallery
        projectId={project.id}
      />

      {/* EXTERNAL LINKS */}

      {project.links?.length > 0 && (
        <div className="detail-links">

          <ProjectLinks
            links={project.links}
          />

        </div>
      )}

    </motion.div>
  );
}

/* =================================
   MAIN PROJECTS SECTION
================================= */

export default function Projects() {
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef(null);

  const [activeCategory, setActiveCategory] =
    useState('All Projects');

  const [selectedProject, setSelectedProject] =
    useState(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  const scrollToSection = () => {
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({
        behavior: reducedMotion
          ? 'instant'
          : 'smooth',
        block: 'start'
      });
    });
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    scrollToSection();
  };

  const handleBack = () => {
    setSelectedProject(null);
    scrollToSection();
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="portfolio-section projects-section"
      ref={sectionRef}
    >

      {/* SECTION HEADING */}

      <div className="section-heading">

        <p className="section-label">
          03 / SELECTED WORK
        </p>

        <h2>Projects & explorations.</h2>

        <p className="section-description">
          A collection of academic projects,
          research and practical implementations
          across software engineering,
          artificial intelligence, cybersecurity
          and data engineering.
        </p>

      </div>

      {selectedProject ? (

        /* INDIVIDUAL PROJECT VIEW */

        <ProjectDetail
          key={selectedProject.id}
          project={selectedProject}
          onBack={handleBack}
        />

      ) : (

        <>

          {/* CATEGORY FILTERS */}

          <div className="project-filters">

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`project-filter ${
                  activeCategory === category
                    ? 'active'
                    : ''
                }`}
                aria-pressed={
                  activeCategory === category
                }
                onClick={() =>
                  handleCategoryChange(category)
                }
              >
                {category}
              </button>
            ))}

          </div>

          {/* PROJECT COUNT */}

          <div className="project-count">

            {String(
              filteredProjects.length
            ).padStart(2, '0')}

            {' '}

            {filteredProjects.length === 1
              ? 'Project'
              : 'Projects'}

          </div>

          {/* PROJECT CARDS */}

          <div className="projects-grid">

            {filteredProjects.map(
              (project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={handleSelectProject}
                />
              )
            )}

          </div>

        </>

      )}

    </section>
  );
}
