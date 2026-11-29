export type ProjectCategory = '.NET' | 'Frontend' | 'Python';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLayer {
  title: string;
  text: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  headline: string;
  description: string;
  narrative: string;
  category: ProjectCategory;
  technologies: string[];
  features: string[];
  layers: ProjectLayer[];
  metrics: ProjectMetric[];
  github: string;
  demo?: string;
  images: string[];
  featured?: boolean;
  status?: string;
}

export const projects: Project[] = [
  {
    slug: 'messenger-backend',
    title: 'Messenger Backend',
    summary:
      'Real-time web messenger backend: REST API and SignalR hub with idempotent delivery, ULID-ordered history, and offline delta sync.',
    headline: 'Messages that arrive once, in order, even on a flaky network.',
    description:
      'A team-built .NET 10 backend for a private web messenger: JWT auth with refresh token rotation, personal dialogs and group chats, WSS message delivery through SignalR, time-sortable ULID keys in PostgreSQL, and S3-compatible media storage (Yandex Object Storage). Deployed with a CI/CD pipeline on Render and Neon.',
    narrative:
      'Built as the backend part of a four-person MVP with a React + RxDB offline-first client. Every message carries a client-side key, so retries after a dropped connection never create duplicates. History and delta sync are served by ULID cursors (after / before), and access to a dialog is checked on every read and write. Foreign dialogs return 404 rather than 403 so their existence is not revealed.',
    category: '.NET',
    technologies: [
      '.NET 10',
      'C#',
      'ASP.NET Core',
      'SignalR',
      'Entity Framework Core',
      'Dapper',
      'PostgreSQL',
      'S3 (Yandex Object Storage)',
      'JWT',
      'Docker',
      'GitHub Actions',
      'xUnit',
    ],
    features: [
      'REST API for auth, profile, user search, dialogs, paginated history and message deletion',
      'SignalR hub at /hubs/chat: send, ack, typing, delete events and presence',
      'Idempotent delivery via clientMessageId with a unique (sender_id, client_message_id) index',
      'ULID keys (varchar(26), "C" collation) for chronological ordering and cursor-based sync',
      'JWT auth with refresh token rotation, email verification, password recovery, bcrypt hashing and strict CORS',
      'EF Core for rare operations, Dapper for high-frequency message inserts and history reads',
      'S3-compatible media storage for avatars, wallpapers, photos and voice messages',
      'RFC 7807 problem+json errors and Swagger documentation',
    ],
    layers: [
      {
        title: 'Transport',
        text: 'REST over HTTPS and a SignalR hub over WSS, with the JWT passed via header or access_token query for WebSocket.',
      },
      {
        title: 'Delivery',
        text: 'Membership check, idempotency lookup, Dapper insert, and an ack to the client so retries return the same server ULID.',
      },
      {
        title: 'Storage',
        text: 'PostgreSQL with ULID primary keys, a (dialog_id, id) index for history and delta sync, DB-side timestamps, soft deletes and cascade dialog removal.',
      },
      {
        title: 'Quality',
        text: 'xUnit unit tests, WebApplicationFactory and Testcontainers integration tests, SignalR client tests, and a GitHub Actions gate that blocks the Render deploy on failure.',
      },
    ],
    metrics: [
      { value: 'SignalR', label: 'Real-time delivery' },
      { value: 'ULID', label: 'Time-sortable keys' },
      { value: 'Idempotent', label: 'Message sending' },
      { value: 'CI/CD', label: 'Tests gate deploy' },
    ],
    github: 'https://github.com/Fozu7916/offline-first-messenger',
    demo: 'https://messenger1-g19r.onrender.com',
    images: [
      '/images/Messenger/Messenger1.png',
      '/images/Messenger/Messenger2.png',
      '/images/Messenger/Messenger3.png',
      '/images/Messenger/Messenger4.png',
      '/images/Messenger/Messenger5.png',
      '/images/Messenger/Messenger6.png',
      '/images/Messenger/Messenger7.png',
    ],
    featured: true,
    status: 'Team MVP, deployed',
  },

  {
    slug: 'drone-lidar',
    title: 'DroneLiDAR',
    summary:
      'Local LiDAR processing tool for reproducible comparison of LAS/LAZ point-cloud epochs, terrain changes, and cut/fill volumes.',
    headline: 'From raw point clouds to a reproducible volume report.',
    description:
      'A .NET desktop pipeline that validates LAS/LAZ data, filters equipment and vegetation, aligns repeated surveys, builds robust DEMs, calculates cut/fill volumes, and produces an auditable result package.',
    narrative:
      'Designed for repeated drone surveys and local processing. The pipeline supports LAS/LAZ 1.2–1.4, deterministic spatial sampling, independent RAW/CLEAN/DEM representations, protective ICP registration, AOI-based volume integration, stable-zone RMS checks, HTML/CSV reporting, and SHA-256 provenance manifests.',
    category: '.NET',
    technologies: [
      '.NET 10',
      'C#',
      'LAS/LAZ',
      'LiDAR',
      'ICP / Kabsch',
      '3D Point Clouds',
      'WebGL',
    ],
    features: [
      'Processes 4M+ points in approximately 3 seconds on a practical workstation profile',
      'LAS/LAZ validation, streaming reads, CRS/WKT compatibility checks and deterministic sampling',
      'Independent RAW, CLEAN and DEM point-cloud representations',
      'Protective ICP registration using stable ground outside the AOI',
      'Robust DEM construction with cut/fill, volume, area, depth and mass calculations',
      'Reproducible Run IDs with HTML report, CSV, metadata and SHA-256 manifest',
    ],
    layers: [
      {
        title: 'Ingestion',
        text: 'Streaming LAS/LAZ processing with format validation, local-coordinate normalization, CRS checks and deterministic spatial sampling for large datasets.',
      },
      {
        title: 'Processing',
        text: 'Classification, voxelization, stable-zone ICP registration, robust DEM generation and AOI-based cut/fill integration.',
      },
      {
        title: 'Verification',
        text: 'Coverage and stable-zone RMS quality gates, independent RAW/CLEAN views, regression tests and synthetic control scenes.',
      },
      {
        title: 'Provenance',
        text: 'Every successful calculation receives an immutable Run ID with parameters, input/output hashes, processing metadata and reproducible result artifacts.',
      },
    ],
    metrics: [
      { value: '4M+', label: 'Points processed' },
      { value: 'LAS/LAZ', label: 'Supported formats' },
      { value: '25M', label: 'Max DEM cells' },
      { value: 'SHA-256', label: 'Result provenance' },
    ],
    github: 'https://github.com/Fozu7916/LidarMVP',
    images: [
      '/images/DroneLiDAR/DroneLiDAR1.png',
      '/images/DroneLiDAR/DroneLiDAR2.png',
      '/images/DroneLiDAR/DroneLiDAR3.png',
      '/images/DroneLiDAR/DroneLiDAR4.png',
    ],
    featured: true,
    status: 'Working prototype',
  },

  {
    slug: 'alekseybook',
    title: 'AlekseyBook',
    summary:
      'Social network backend API & web platform featuring user relations, secure auth, real-time messaging, and interactive feeds.',
    headline: 'Profiles, a feed and live chat on one authenticated surface.',
    description:
      'A completed social MVP: friend requests, a media feed, notifications and SignalR chat with typing, read status and reconnect.',
    narrative:
      'The live demo is offline. JWT, XSS and CSRF stay on the API; the React client uses TypeScript and CSS Modules, with lazy images and infinite scroll on the feed.',
    category: '.NET',
    technologies: [
      'ASP.NET Core',
      'Entity Framework Core',
      'MySQL',
      'SignalR',
      'React',
      'TypeScript',
    ],
    features: [
      'Profiles, friend requests and user search',
      'Real-time chat with typing and read status',
      'Feed with comments, likes and media',
      'Online presence, notifications and reconnect',
    ],
    layers: [
      {
        title: 'Graph',
        text: 'Profiles, friend requests, a friends list and user search.',
      },
      {
        title: 'Feed',
        text: 'Posts with comments, likes, media and infinite scroll.',
      },
      {
        title: 'Presence',
        text: 'SignalR chat, online state, notifications and connection recovery.',
      },
    ],
    metrics: [
      { value: 'Archived MVP', label: 'Completed cycle' },
      { value: 'SignalR', label: 'Chat and presence' },
      { value: 'JWT', label: 'Authenticated API' },
    ],
    github: 'https://github.com/Fozu7916/AlekseyBook',
    demo: 'https://fozu7916.github.io/ItTest/',
    images: [
      '/images/Alekseybook/Alekseybook1.png',
      '/images/Alekseybook/Alekseybook2.png',
      '/images/Alekseybook/Alekseybook3.png',
      '/images/Alekseybook/Alekseybook4.png',
      '/images/Alekseybook/Alekseybook5.png',
      '/images/Alekseybook/Alekseybook6.png',
      '/images/Alekseybook/Alekseybook7.png',
      '/images/Alekseybook/Alekseybook8.png',
    ],
    featured: true,
    status: 'Archived MVP',
  },

  {
    slug: 'hacaton-pro-techno',
    title: 'HacatonProTechno',
    summary:
      'Automated media processing pipeline: targeted routine data collection, metric extraction, and scheduled distribution.',
    headline: 'From noisy feeds to a scheduled signal.',
    description:
      'A hackathon pipeline that watches selected groups, scores incoming posts, and ships the useful remainder to target audiences.',
    narrative:
      'Parser, analytics and publisher stay in separate modules. Short-window statistics and PDF reports sit beside a worker that publishes on a schedule.',
    category: 'Python',
    technologies: [
      'Python',
      'Async Parsers',
      'Telegram API',
      'VK API',
    ],
    features: [
      'VK and Telegram async parsers',
      'Priority scoring and post processing',
      'Group statistics and metric extraction',
      'Scheduled publishing to target groups',
    ],
    layers: [
      {
        title: 'Parser',
        text: 'Specialized VK and Telegram modules pull posts, comments and files.',
      },
      {
        title: 'Analytics',
        text: 'Priority scoring, incoming-post processing and PDF reports.',
      },
      {
        title: 'Publisher',
        text: 'A scheduled worker delivers prepared content to target groups.',
      },
    ],
    metrics: [
      { value: 'VK + TG', label: 'Source networks' },
      { value: 'Pipeline', label: 'Parser to publish' },
      { value: 'Automated', label: 'Data Collection' },
    ],
    github: 'https://github.com/Fozu7916/HacatonProTechno',
    images: [
      '/images/Hacaton/Hacaton1.jpg',
      '/images/Hacaton/Hacaton2.jpg',
      '/images/Hacaton/Hacaton3.jpg',
      '/images/Hacaton/Hacaton4.jpg',
      '/images/Hacaton/Hacaton5.jpg',
    ],
    featured: false,
    status: 'Hackathon product',
  },

  {
    slug: 'it-career-test',
    title: 'IT Career Test',
    summary:
      'Interactive career guidance service that evaluates user aptitude for 14 IT specializations using a weighted scoring system.',
    headline: 'Find your direction in IT through a transparent scoring system.',
    description:
      'A client-side career guidance application that helps aspiring developers identify suitable IT specializations. Users can take a quick 15-question test or a more detailed 50-question assessment.',
    narrative:
      'Built as a lead magnet and a practical tool for aspiring developers within the Build in Public concept. The scoring system evaluates skills, interests and soft skills across 14 IT areas, presenting results as a transparent score breakdown rather than a generic recommendation.',
    category: 'Frontend',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'GitHub Pages',
    ],
    features: [
      'Quick test with 15 questions to identify the top 3 matching IT areas',
      'Full test with 50 questions for a more detailed assessment',
      'Weighted scoring system covering 14 IT specializations',
      'Assessment of hard skills, soft skills and personal interests',
      'Transparent results presented as a score breakdown',
      'Fully client-side SPA with no backend dependency',
    ],
    layers: [
      {
        title: 'Assessment',
        text: 'Quick and full questionnaires collect information about user skills, interests and preferences.',
      },
      {
        title: 'Scoring',
        text: 'A weighted scoring system evaluates answers across 14 IT specializations.',
      },
      {
        title: 'Results',
        text: 'The application presents ranked specializations with a transparent score breakdown.',
      },
    ],
    metrics: [
      { value: '14', label: 'IT specializations' },
      { value: '15', label: 'Quick test questions' },
      { value: '50', label: 'Full test questions' },
      { value: 'SPA', label: 'No backend required' },
    ],
    github: 'https://github.com/Fozu7916/ItTest',
    images: [
      '/images/Test/Test1.png',
      '/images/Test/Test2.png',
      '/images/Test/Test3.png',
    ],
    featured: false,
    status: 'Deployed',
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export const getProject = (slug?: string) =>
  projects.find((project) => project.slug === slug);

export const getProjectIndex = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);

  return index >= 0 ? String(index + 1).padStart(2, '0') : '00';
};