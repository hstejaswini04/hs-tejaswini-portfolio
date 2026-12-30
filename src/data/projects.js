
export const projects = [
  {
    id: 'encrypted-traffic',
    number: '01',
    category: 'Security',
    type: 'Senior Design Project',
    title: 'Malicious Encrypted Traffic Detection',
    subtitle: 'Intelligent threat detection without decryption',
    description:
      'A machine learning system that identifies malicious DNS-over-HTTPS traffic using network flow characteristics without decrypting packet contents.',
    technologies: [
      'Python',
      'Scikit-learn',
      'Machine Learning',
      'DoH',
      'Streamlit'
    ],
    architecture: [
      'Encrypted DoH Traffic',
      'Flow Features',
      'Preprocessing',
      'ML Classifier',
      'Detection Dashboard'
    ],
    highlights: [
      'Statistical analysis of encrypted network traffic.',
      'Preprocessing and alignment of 28 common traffic features.',
      'Machine learning model evaluation.',
      'Interactive threat detection and feature analysis dashboard.'
    ],
    contribution:
      'Dataset analysis, preprocessing, model development, evaluation and dashboard implementation.',
    metrics: [
      {
        value: '28',
        label: 'Common traffic features'
      }
    ],
    outcome:
      'A deployed machine learning dashboard for analyzing and classifying encrypted network traffic.',
    featured: true,
    links: [
      {
        label: 'Live Demo',
        url: 'https://encrypted-traffic-detection-final.streamlit.app/'
      },
      {
        label: 'Source Code',
        url: 'https://github.com/hstejaswini04/Encrypted-Traffic-Detection'
      }
    ]
  },

  {
    id: 'cmm-dashboard',
    number: '02',
    category: 'Software',
    type: 'Industry Project',
    title: 'Smart CMM Monitoring & Reporting Dashboard',
    subtitle: 'Industrial inspection management',
    description:
      'An industry-oriented web application developed for DANA to streamline Coordinate Measuring Machine inspection monitoring, reporting and historical data analysis.',
    technologies: [
      'Django',
      'PostgreSQL',
      'Cloudinary',
      'Web Development',
      'Data Visualization'
    ],
    architecture: [
      'Inspection Records',
      'Django Application',
      'Database & File Storage',
      'Monitoring Dashboard',
      'Reports & Alerts'
    ],
    highlights: [
      'Inspection tracking and historical record management.',
      'Role-based user workflows.',
      'PDF report management.',
      'Email notifications for failed inspections.',
      'Inspection analytics and visualization.'
    ],
    contribution:
      'Developed frontend interfaces for inspection monitoring, analytics, report management and user-facing workflows.',
    metrics: [],
    outcome:
      'An industrial software solution delivered to the industry partner.',
    note:
      'Source code is confidential and is not publicly available.',
    links: []
  },

  {
    id: 'connectflow',
    number: '03',
    category: 'Software',
    type: 'Full-Stack Development',
    title: 'ConnectFlow',
    subtitle: 'Real-time communication platform',
    description:
      'A full-stack messaging application supporting real-time conversations and collaborative communication.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT'
    ],
    architecture: [
      'React Frontend',
      'REST API & Socket.IO',
      'Authentication & Messaging Services',
      'MongoDB'
    ],
    highlights: [
      'Real-time messaging and group conversations.',
      'Message reactions, replies and pinned messages.',
      'Media sharing and voice messages.',
      'Authenticated communication and connection recovery.'
    ],
    contribution:
      'Full-stack implementation, real-time messaging workflows and integration testing.',
    metrics: [
      {
        value: '16/16',
        label: 'Backend integration tests passed'
      }
    ],
    outcome:
      'A functional real-time communication application with automated backend integration tests.',
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/hstejaswini04/ConnectFlow'
      },
      {
        label: 'Live Demo',
        url: 'https://connectflow-hst.vercel.app/'
      }
    ]
  },

  {
    id: 'taskflow',
    number: '04',
    category: 'Software',
    type: 'Full-Stack Development',
    title: 'TaskFlow',
    subtitle: 'Task and category management',
    description:
      'A full-stack productivity application for organizing tasks, managing categories and tracking progress in private user workspaces.',
    technologies: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'JWT',
      'REST APIs'
    ],
    architecture: [
      'React Frontend',
      'Express REST API',
      'JWT Authentication',
      'MongoDB Atlas'
    ],
    highlights: [
      'Private workspaces with task and category management.',
      'Filtering by status, priority and due date.',
      'Progress statistics, grid and list views, and theme customization.',
      'Protected APIs with Helmet, CORS and rate limiting.'
    ],
    contribution:
      'Frontend and backend implementation, database integration, authentication and deployment.',
    metrics: [],
    outcome:
      'A deployed task management application with personalized workspaces.',
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/hstejaswini04/TaskFlow'
      },
      {
        label: 'Live Demo',
        url: 'https://taskflow-hst.vercel.app/'
      }
    ]
  },

  {
    id: 'lung-nodule',
    number: '05',
    category: 'AI & ML',
    type: 'Research Project',
    title: 'Lung Nodule Segmentation',
    subtitle: 'Autoencoder-initialized 3D Attention U-Net',
    description:
      'A deep learning approach to segment lung nodules from volumetric CT images using self-supervised feature learning and attention-based segmentation.',
    technologies: [
      'Python',
      'PyTorch',
      'Deep Learning',
      '3D Attention U-Net',
      'Transfer Learning',
      'Medical Imaging'
    ],
    architecture: [
      'LIDC-IDRI CT Images',
      '3D Preprocessing',
      'Autoencoder Pretraining',
      '3D Attention U-Net',
      'Segmentation Mask'
    ],
    highlights: [
      'Volumetric CT image processing.',
      'Self-supervised 3D autoencoder pretraining.',
      'Feature transfer to the segmentation network.',
      'Focal Tversky Loss for class imbalance.'
    ],
    contribution:
      'Contributed to model development, training, evaluation and research paper preparation.',
    metrics: [
      {
        value: '89.5%',
        label: 'Dice score'
      },
      {
        value: '96.2%',
        label: 'Sensitivity'
      }
    ],
    outcome:
      'Research presented at the International Conference on Computer Vision and Robotics, NIT Goa.',
    links: []
  },

  {
    id: 'dental-appointment',
    number: '06',
    category: 'Software',
    type: 'Full-Stack Development',
    title: 'Dental Appointment Management System',
    subtitle: 'Digital clinic administration',
    description:
      'A full-stack web application that simplifies dental appointment booking, clinic administration and patient communication through automated SMS services.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'SQL',
      'Twilio',
      'REST APIs'
    ],
    architecture: [
      'Patient / Admin',
      'React Frontend',
      'Express REST API',
      'SQL Database & Twilio'
    ],
    highlights: [
      'Patient OTP authentication.',
      'Secure administrator access.',
      'Appointment booking and scheduling.',
      'Appointment approval and rejection workflows.',
      'Automated SMS verification and confirmations.'
    ],
    contribution:
      'Handled major frontend and backend development, API integration, database integration and overall system implementation.',
    metrics: [],
    outcome:
      'A functional appointment management application integrating patient and administrator workflows.',
    links: [
      {
        label: 'Frontend Code',
        url: 'https://github.com/hstejaswini04/Amrutha-Dental-Clinic-Frontend'
      },
      {
        label: 'Backend Code',
        url: 'https://github.com/hstejaswini04/Amrutha-Dental-Clinic-Backend'
      }
    ]
  },

  {
    id: 'secure-file-sharing',
    number: '07',
    category: 'Security',
    type: 'Applied Cryptography',
    title: 'Secure File Sharing Using Hybrid Cryptography',
    subtitle: 'Encrypted remote file transfer',
    description:
      'A secure file sharing application combining symmetric and asymmetric cryptography to protect files during remote transfer between computers.',
    technologies: [
      'Python',
      'AES-256-GCM',
      'RSA',
      'SHA-256',
      'FastAPI',
      'Streamlit',
      'Tailscale'
    ],
    architecture: [
      'Sender Application',
      'Hybrid Encryption',
      'Tailscale Network',
      'FastAPI Receiver',
      'File Decryption'
    ],
    highlights: [
      'Authenticated file encryption using AES-256-GCM.',
      'RSA-OAEP encryption of symmetric keys.',
      'Public key fingerprint verification.',
      'Token-authenticated remote transfer.',
      'Automatic receiver-side file decryption.'
    ],
    metrics: [
      {
        value: '256-bit',
        label: 'AES key size'
      },
      {
        value: '2048-bit',
        label: 'RSA key size'
      }
    ],
    outcome:
      'Demonstrated encrypted file transfer and recovery between separate computers.',
    links: []
  },

  {
    id: 'rag-chatbot',
    number: '08',
    category: 'AI & ML',
    type: 'Generative AI',
    title: 'RAG-Based Academic AI Chatbot',
    subtitle: 'Knowledge-assisted conversational AI',
    description:
      'A retrieval-augmented generation chatbot designed to provide context-aware responses using external knowledge sources.',
    technologies: [
      'Python',
      'LangGraph',
      'RAG',
      'Large Language Models'
    ],
    architecture: [
      'Knowledge Sources',
      'Information Retrieval',
      'Retrieved Context',
      'Language Model',
      'Chat Response'
    ],
    highlights: [
      'Retrieval-augmented generation workflow.',
      'Integration of external knowledge sources.',
      'Context-aware response generation.'
    ],
    metrics: [],
    outcome:
      'An academic exploration of knowledge-assisted conversational AI.',
    links: []
  },

  {
    id: 'ecommerce-analysis',
    number: '09',
    category: 'Data Engineering',
    type: 'ETL & Business Analytics',
    title: 'E-Commerce Sales Data Analysis',
    subtitle: 'Cloud data integration and business insights',
    description:
      'An end-to-end ETL pipeline using Informatica Cloud Data Integration to transform e-commerce transaction records into actionable business insights.',
    technologies: [
      'Informatica IICS',
      'ETL',
      'Cloud Data Integration',
      'Data Transformation',
      'CSV'
    ],
    architecture: [
      'E-Commerce CSV',
      'IICS Source',
      'ETL Transformations',
      'KPI Processing',
      'Output Datasets'
    ],
    highlights: [
      'Revenue segmentation and product performance analysis.',
      'Cancelled order and revenue loss analysis.',
      'Rule-based suspicious order identification.',
      'Sensitive customer data masking.',
      'Sales ranking and business KPI generation.'
    ],
    metrics: [
      {
        value: '8',
        label: 'Business KPIs'
      },
      {
        value: '7',
        label: 'Transformation types'
      }
    ],
    outcome:
      'Structured analytical outputs supporting revenue analysis, product evaluation and data privacy.',
    links: []
  },

  {
    id: 'adhd-prediction',
    number: '10',
    category: 'AI & ML',
    type: 'WiDS Datathon 2025',
    title: 'ADHD & Gender Prediction',
    subtitle: 'Machine learning on multimodal data',
    description:
      'A machine learning project investigating ADHD and sex classification using functional brain connectivity, behavioral and demographic data from the WiDS Datathon 2025.',
    technologies: [
      'Python',
      'XGBoost',
      'Scikit-learn',
      'Optuna',
      'SMOTE',
      'EDA'
    ],
    architecture: [
      'Multimodal Dataset',
      'Data Integration',
      'Feature Selection',
      'XGBoost Classifiers',
      'ADHD & Sex Prediction'
    ],
    highlights: [
      'Integration of quantitative, categorical and connectome data.',
      'Missing value imputation using LassoCV.',
      'High-dimensional feature selection.',
      'Class balancing and hyperparameter optimization.',
      'Sex prediction probabilities used as an ADHD model feature.'
    ],
    metrics: [
      {
        value: '19,000+',
        label: 'Connectome features'
      },
      {
        value: '96%',
        label: 'Reported ADHD recall'
      }
    ],
    outcome:
      'An experimental classification pipeline developed for the WiDS Datathon 2025.',
    links: []
  }
];
