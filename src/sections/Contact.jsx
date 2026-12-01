
import { useEffect, useState } from 'react';

import {
  motion,
  useReducedMotion
} from 'framer-motion';

import {
  Mail,
  Phone,
  GitBranch,
  BriefcaseBusiness,
  MapPin,
  ArrowUpRight,
  Download,
  FileText
} from 'lucide-react';

import '../styles/contact.css';

const contactDetails = [
  {
    id: 'email',
    label: 'Email',
    value: 'hs.tejaswini04@gmail.com',
    href: 'mailto:hs.tejaswini04@gmail.com',
    icon: Mail
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 63609 54356',
    href: 'tel:+916360954356',
    icon: Phone
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://www.linkedin.com/in/h-s-tejaswini-3a9012414',
    icon: BriefcaseBusiness,
    external: true
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'hstejaswini04',
    href: 'https://github.com/hstejaswini04',
    icon: GitBranch,
    external: true
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Karnataka, India',
    icon: MapPin
  }
];

const resumePath = '/documents/resume.pdf';

function ContactItem({ item }) {
  const Icon = item.icon;

  const content = (
    <>

      <div className="contact-icon">
        <Icon size={22} strokeWidth={1.6} />
      </div>

      <div className="contact-item-content">

        <p className="contact-item-label">
          {item.label}
        </p>

        <p className="contact-item-value">
          {item.value}
        </p>

      </div>

      {item.href && (
        <ArrowUpRight
          size={18}
          className="contact-arrow"
        />
      )}

    </>
  );

  if (!item.href) {
    return (
      <div className="contact-item">
        {content}
      </div>
    );
  }

  return (
    <a
      className="contact-item contact-clickable"
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={
        item.external
          ? 'noopener noreferrer'
          : undefined
      }
    >
      {content}
    </a>
  );
}

export default function Contact() {
  const reducedMotion = useReducedMotion();

  const [resumeAvailable, setResumeAvailable] =
    useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function checkResume() {
      try {
        const response = await fetch(resumePath, {
          method: 'HEAD',
          signal: controller.signal
        });

        const contentType =
          response.headers.get('content-type') || '';

        setResumeAvailable(
          response.ok &&
          contentType.includes('application/pdf')
        );
      } catch {
        setResumeAvailable(false);
      }
    }

    checkResume();

    return () => controller.abort();
  }, []);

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
      id="contact"
      className="contact-section"
    >

      <motion.div
        className="section-heading"
        {...reveal}
      >

        <p className="section-label">
          05 / GET IN TOUCH
        </p>

        <h2>
          Let's build something meaningful.
        </h2>

        <p className="contact-introduction">
          I'm currently exploring internship and
          entry-level opportunities where I can apply
          my technical skills, contribute to meaningful
          projects and grow as an engineer.
        </p>

      </motion.div>

      <div className="contact-grid">

        <motion.div
          className="contact-information glass"
          {...reveal}
        >

          <p className="contact-eyebrow">
            CONTACT INFORMATION
          </p>

          <h3>Let's connect.</h3>

          <div className="contact-items">

            {contactDetails.map((item) => (
              <ContactItem
                key={item.id}
                item={item}
              />
            ))}

          </div>

        </motion.div>

        <div className="contact-right">

          <motion.article
            className="resume-card glass"
            {...reveal}
          >

            <div className="resume-icon">
              <FileText
                size={34}
                strokeWidth={1.4}
              />
            </div>

            <p className="contact-eyebrow">
              PROFESSIONAL PROFILE
            </p>

            <h3>My Resume</h3>

            <p className="resume-description">
              A concise overview of my education,
              technical expertise, academic projects,
              research experience and certifications.
            </p>

            {resumeAvailable ? (

              <div className="resume-actions">

                <a
                  href={resumePath}
                  download="HS_Tejaswini_Resume.pdf"
                  className="resume-download"
                >
                  <Download size={18} />
                  Download Resume
                </a>

                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-view"
                >
                  View Resume
                  <ArrowUpRight size={17} />
                </a>

              </div>

            ) : (

              <p className="resume-unavailable">
                Please contact me for a copy of
                my resume.
              </p>

            )}

          </motion.article>

          <motion.article
            className="opportunity-card glass"
            {...reveal}
          >

            <div className="opportunity-status">

              <span className="opportunity-dot" />

              <span>
                Open to opportunities
              </span>

            </div>

            <h3>Ready for the next chapter.</h3>

            <p>
              Interested in software engineering,
              full-stack development, artificial
              intelligence, data engineering and
              emerging technologies.
            </p>

            <a
              href="mailto:hs.tejaswini04@gmail.com"
              className="opportunity-link"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </a>

          </motion.article>

        </div>

      </div>

      <motion.div
        className="contact-closing"
        {...reveal}
      >

        <span className="contact-closing-line" />

        <p>
          Always learning. Always building.
        </p>

        <span className="contact-closing-line" />

      </motion.div>

    </section>
  );
}
