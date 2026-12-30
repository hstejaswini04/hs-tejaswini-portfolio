
import { useId } from 'react';

import {
  ShieldCheck,
  LockKeyhole,
  Brain,
  Activity,
  ScanLine,
  Monitor,
  CalendarDays,
  FileText,
  Laptop,
  MessageSquare,
  Database,
  BarChart3,
  Network,
  ArrowRight,
  Bot,
  Layers,
  Users,
  Radio,
  ListTodo,
  ClipboardCheck
} from 'lucide-react';

import '../styles/projectCover.css';

/* =================================
   CUSTOM TOOTH ICON
================================= */

function ToothIcon({
  size = 48,
  strokeWidth = 1.3
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth * 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="
          M32 12
          C22 4 8 9 9 24
          C10 34 16 39 18 49
          C20 60 26 58 28 47
          L30 37
          Q32 32 34 37
          L36 47
          C38 58 44 60 46 49
          C48 39 54 34 55 24
          C56 9 42 4 32 12
          Z
        "
      />

      <path d="M23 13 Q32 20 41 13" />
    </svg>
  );
}

/* =================================
   CUSTOM LUNG NODULE ICON
================================= */

function LungIcon({
  size = 48,
  strokeWidth = 1.3
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth * 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* LEFT LUNG */}

      <path
        d="
          M27 19
          C22 12 16 15 10 25
          C5 34 3 47 8 53
          C12 58 24 54 27 47
          Z
        "
        fill="currentColor"
        fillOpacity="0.06"
      />

      {/* RIGHT LUNG */}

      <path
        d="
          M37 19
          C42 12 48 15 54 25
          C59 34 61 47 56 53
          C52 58 40 54 37 47
          Z
        "
        fill="currentColor"
        fillOpacity="0.06"
      />

      {/* TRACHEA AND BRONCHI */}

      <path
        d="
          M32 5 V22
          M32 22 L19 35
          M32 22 L45 35
        "
      />

      {/* BRONCHIAL BRANCHES */}

      <path
        d="
          M19 35 L13 43
          M19 35 L22 45
          M45 35 L51 43
          M45 35 L42 45
        "
        strokeOpacity="0.6"
      />

      {/* DETECTED LUNG NODULE */}

      <circle
        cx="47"
        cy="43"
        r="3.8"
        fill="#cdeaf5"
        stroke="none"
      />

      {/* SEGMENTATION BOUNDARY */}

      <circle
        cx="47"
        cy="43"
        r="7"
        stroke="#cdeaf5"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

/* =================================
   PROJECT COVER DESIGNS
   Mapped using permanent project IDs
================================= */

const coverDesigns = {

  'encrypted-traffic': {
    left: Network,
    center: ShieldCheck,
    right: LockKeyhole
  },

  'lung-nodule': {
    left: ScanLine,
    center: LungIcon,
    right: Brain
  },

  'cmm-dashboard': {
    left: ScanLine,
    center: Monitor,
    right: BarChart3
  },

  'dental-appointment': {
    left: CalendarDays,
    center: ToothIcon,
    right: Monitor
  },

  'secure-file-sharing': {
    left: FileText,
    center: LockKeyhole,
    right: Laptop
  },

  'rag-chatbot': {
    left: FileText,
    center: Bot,
    right: MessageSquare
  },

  'ecommerce-analysis': {
    left: Database,
    center: Layers,
    right: BarChart3
  },

  'adhd-prediction': {
    left: Activity,
    center: Brain,
    right: Network
  },

  'connectflow': {
    left: Users,
    center: MessageSquare,
    right: Radio
  },

  'taskflow': {
    left: ListTodo,
    center: ClipboardCheck,
    right: BarChart3
  }
};

/* =================================
   DEFAULT PROJECT COVER
================================= */

const defaultCover = {
  left: FileText,
  center: Monitor,
  right: Layers
};

/* =================================
   PROJECT COVER COMPONENT
================================= */

export default function ProjectCover({ project }) {
  const gradientId = useId();

  const design =
    coverDesigns[project.id] || defaultCover;

  const LeftIcon = design.left;
  const CenterIcon = design.center;
  const RightIcon = design.right;

  return (
    <div
      className="project-cover"
      aria-hidden="true"
    >

      {/* BACKGROUND GLOW */}

      <div className="project-cover-glow" />

      <div className="project-cover-grid" />

      {/* OCEAN WAVE */}

      <svg
        className="project-cover-wave"
        viewBox="0 0 600 180"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId}>

            <stop
              offset="0%"
              stopColor="#cdeaf5"
              stopOpacity="0"
            />

            <stop
              offset="50%"
              stopColor="#cdeaf5"
              stopOpacity="0.5"
            />

            <stop
              offset="100%"
              stopColor="#cdeaf5"
              stopOpacity="0"
            />

          </linearGradient>
        </defs>

        <path
          d="M-50 110 Q100 25 250 100 T650 75"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.2"
        />

        <path
          d="M-50 125 Q100 40 250 115 T650 90"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="0.7"
        />

      </svg>

      {/* PROJECT ILLUSTRATION */}

      <div className="project-cover-visual">

        <div className="project-cover-side">
          <LeftIcon
            size={26}
            strokeWidth={1.3}
          />
        </div>

        <div className="project-cover-connector">
          <ArrowRight
            size={17}
            strokeWidth={1.2}
          />
        </div>

        <div className="project-cover-center">

          <div className="project-cover-orbit" />

          <CenterIcon
            size={48}
            strokeWidth={1.3}
          />

        </div>

        <div className="project-cover-connector">
          <ArrowRight
            size={17}
            strokeWidth={1.2}
          />
        </div>

        <div className="project-cover-side">
          <RightIcon
            size={26}
            strokeWidth={1.3}
          />
        </div>

      </div>

      <div className="project-cover-reflection" />

    </div>
  );
}
