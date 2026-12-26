
import { useEffect, useState } from 'react';

import {
  motion,
  useReducedMotion
} from 'framer-motion';

import {
  BookOpen,
  Award,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  FileText,
  ShieldCheck
} from 'lucide-react';

import '../styles/research.css';

const certifications = [
  {
    id: 'hci',
    title: 'Human-Computer Interaction',
    issuer: 'NPTEL',
    year: '2026',
    achievement: 'Elite + Gold',
    description:
      'User-centered design, usability, interaction design and human-computer interaction principles.',
    gold: true,
    certificate:
      '/documents/certificates/nptel-hci.pdf'
  },
  {
    id: 'software-testing',
    title: 'Software Testing',
    issuer: 'NPTEL',
    year: '2026',
    achievement: 'Successfully Completed',
    description:
      'Software verification, test design techniques, structural testing and software quality assurance.',
    gold: false,
    certificate:
      '/documents/certificates/nptel-software-testing.pdf'
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    year: '2026',
    date: '26 December 2026',
    achievement: 'Certificate of Completion',
    description:
      'Foundational knowledge of cloud computing, AWS services, cloud security, pricing and shared responsibility.',
    gold: false,
    certificate:
      '/documents/certificates/aws-cloud-practitioner-essentials.pdf'
  },
  {
    id: 'sql-intermediate',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    year: '2026',
    date: '22 December 2026',
    achievement: 'Skill Certification',
    description:
      'Relational database querying, SQL joins, subqueries, aggregations and intermediate SQL problem-solving.',
    gold: false,
    certificate:
      '/documents/certificates/hackerrank-sql-intermediate.pdf'
  },
  {
    id: 'ibm-cybersecurity',
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    year: '2026',
    date: '23 December 2026',
    achievement: 'Digital Credential',
    description:
      'Cybersecurity principles, threat identification, security controls, risk management and data protection.',
    gold: false,
    certificate:
      '/documents/certificates/ibm-cybersecurity-fundamentals.pdf',
    verification:
      'https://www.credly.com/badges/0c0f3cb4-eddf-4fb6-b794-3506a2a0d271'
  }
];

function CertificateLink({ path }) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function checkCertificate() {
      try {
        const response = await fetch(path, {
          method: 'HEAD',
          signal: controller.signal
        });

        const contentType =
          response.headers.get('content-type') || '';

        setAvailable(
          response.ok &&
          contentType.includes('application/pdf')
        );
      } catch {
        setAvailable(false);
      }
    }

    checkCertificate();

    return () => controller.abort();
  }, [path]);

  if (!available) return null;

  return (
    <a
      href={path}
      target="_blank"
      rel="noopener noreferrer"
      className="research-link"
    >
      <FileText size={16} />
      View Certificate
      <ArrowUpRight size={14} />
    </a>
  );
}

function CertificationCard({ certification }) {
  return (
    <article className="certification-card glass">

      <div className="certification-top">

        <div
          className={
            certification.gold
              ? 'certificate-icon gold-icon'
              : 'certificate-icon'
          }
        >
          <Award size={30} strokeWidth={1.5} />
        </div>

        <span className="certificate-year">
          {certification.year}
        </span>

      </div>

      <p className="certificate-issuer">
        {certification.issuer}
      </p>

      <h4>{certification.title}</h4>

      <p
        className={
          certification.gold
            ? 'certificate-achievement gold-achievement'
            : 'certificate-achievement'
        }
      >
        {certification.achievement}
      </p>

      {certification.date && (
        <p className="certificate-date">
          <CalendarDays size={14} />
          {certification.date}
        </p>
      )}

      <p className="certificate-description">
        {certification.description}
      </p>

      <div className="certificate-footer">

        <CertificateLink
          path={certification.certificate}
        />

        {certification.verification && (
          <a
            href={certification.verification}
            target="_blank"
            rel="noopener noreferrer"
            className="research-link"
          >
            <ShieldCheck size={16} />
            Verify Credential
            <ArrowUpRight size={14} />
          </a>
        )}

      </div>

    </article>
  );
}

export default function Research() {
  const reducedMotion = useReducedMotion();

  const reveal = {
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 20 },

    whileInView: {
      opacity: 1,
      y: 0
    },

    viewport: {
      once: true,
      amount: 0.15
    },

    transition: {
      duration: reducedMotion ? 0 : 0.6
    }
  };

  return (
    <section
      id="research"
      className="research-section"
    >

      <motion.div
        className="section-heading"
        {...reveal}
      >

        <p className="section-label">
          04 / RESEARCH & RECOGNITION
        </p>

        <h2>Beyond the classroom.</h2>

        <p className="research-introduction">
          Exploring applied research and continuously
          expanding my technical knowledge through
          academic initiatives and professional learning.
        </p>

      </motion.div>

      <motion.article
        className="research-paper glass"
        {...reveal}
      >

        <div className="research-paper-top">

          <div className="research-paper-icon">
            <BookOpen size={27} strokeWidth={1.5} />
          </div>

          <span className="research-eyebrow">
            International Conference
          </span>

        </div>

        <h3>
          Autoencoder-Initialized 3D Attention U-Net
          for Lung Nodule Segmentation in CT Images
        </h3>

        <p className="research-role">
          Co-author & Presenter
        </p>

        <p className="conference-name">
          6th International Conference on Computer
          Vision and Robotics (CVR 2026)
        </p>

        <div className="conference-details">

          <span>
            <MapPin size={17} />
            National Institute of Technology Goa
          </span>

          <span>
            <CalendarDays size={17} />
            24–25 April 2026
          </span>

        </div>

        <p className="research-summary">
          Investigated self-supervised feature learning
          and attention-based deep learning for
          volumetric lung nodule segmentation using
          the LIDC-IDRI CT dataset. The approach
          combines autoencoder pretraining with a
          3D Attention U-Net to improve segmentation
          performance.
        </p>

        <div className="research-results">

          <div className="research-result">
            <strong>89.5%</strong>
            <span>Dice Score</span>
          </div>

          <div className="research-result">
            <strong>96.2%</strong>
            <span>Sensitivity</span>
          </div>

        </div>

        <div className="research-paper-footer">

          <CertificateLink
            path="/documents/certificates/cvr-2026.pdf"
          />

          <a
            href="https://scrs.in/conference/cvr2026/page/cvr_2026_program_schedule"
            target="_blank"
            rel="noopener noreferrer"
            className="research-link"
          >
            Conference Programme
            <ArrowUpRight size={15} />
          </a>

        </div>

      </motion.article>

      <motion.div
        className="certifications-section"
        {...reveal}
      >

        <div className="certifications-heading">

          <p className="research-eyebrow">
            CONTINUOUS LEARNING
          </p>

          <h3>Certifications</h3>

        </div>

        <div className="certifications-grid">

          {certifications.map((certification) => (
            <CertificationCard
              key={certification.id}
              certification={certification}
            />
          ))}

        </div>

      </motion.div>

    </section>
  );
}
