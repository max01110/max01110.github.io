// All site content lives here. Components only read from this file.

export interface EducationEntry {
  degree: string;
  specialization: string;
  minor?: string;
  university: string;
  department?: string;
  location: string;
  period: string;
  logo?: string;
  supervisor?: string;
  supervisorUrl?: string;
  lab?: string;
  labUrl?: string;
}

export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: { name: string; highlight?: boolean }[];
  venue: string;
  location: string;
  award?: string;
  thumbnail?: string;
  links: { arxiv?: string; pdf?: string };
}

export interface Project {
  title: string;
  /** Optional short line under the title, e.g. "Undergraduate thesis". */
  subtitle?: string;
  period: string;
  description: string;
  details: string;
}

export const personalInfo = {
  name: "Maxime Michet",
  email: "michet.maxime@gmail.com",
  github: "https://github.com/max01110",
  linkedin: "https://www.linkedin.com/in/max-michet/",
  // Leave empty to hide the Scholar icon in the intro.
  googleScholar: "https://scholar.google.com/citations?user=rdp9c2UAAAAJ&hl=en",
};

// Paragraphs are separated by blank lines; [text](url) becomes a link.
export const bio = `Hi, I'm Max! I'm a M.A.Sc. student at the [University of Toronto Robotics and AI Laboratory (TRAIL)](https://www.trailab.utias.utoronto.ca/) with [Prof. Steven Waslander](https://www.trailab.utias.utoronto.ca/steven-waslander), part of the [University of Toronto Robotics Institute](https://robotics.utoronto.ca/) and [UTIAS](https://www.utias.utoronto.ca/). I'm also a Faculty Affiliate Researcher at the [Vector Institute](https://vectorinstitute.ai/).

My research is broadly focused on 3D perception for autonomous robots and vehicles, with interests in 3D scene graphs and long-horizon memory for mobile robots. I'm interested in building robust, scalable systems that work reliably in the real world.

Previously, I worked at [MDA Space](https://mda.space/) on the Canadarm3 robotic arm for NASA's Artemis program. I've also worked on various research projects, including transformer-based visual odometry and autonomous drone racing.`;

export const education: EducationEntry[] = [
  {
    degree: "Master of Applied Science (MASc)",
    specialization: "Robotics and AI",
    university: "University of Toronto",
    department: "Institute for Aerospace Studies (UTIAS)",
    location: "Toronto, Canada",
    period: "September 2026 – Present",
    logo: "/images/education/uoft-crest.png",
    supervisor: "Professor Steven Waslander",
    supervisorUrl: "https://www.trailab.utias.utoronto.ca/steven-waslander",
    lab: "Toronto Robotics and AI Laboratory (TRAIL)",
    labUrl: "https://www.trailab.utias.utoronto.ca/",
  },
  {
    degree: "Bachelor of Applied Science in Engineering Science",
    specialization: "Aerospace Engineering + PEY Co-op",
    minor: "Mechatronics and Robotics",
    university: "University of Toronto",
    location: "Toronto, Canada",
    period: "September 2021 – June 2026",
    logo: "/images/education/uoft-crest.png",
  },
];

export const publications: Publication[] = [
  {
    id: "C.1",
    year: 2024,
    title: "Time Optimal Gate Traversing Planner for Autonomous Drone Racing",
    authors: [
      { name: "C. Qin" },
      { name: "M. Michet", highlight: true },
      { name: "J. Chen" },
      { name: "H. Liu" },
    ],
    venue: "IEEE International Conference on Robotics and Automation (ICRA)",
    location: "Yokohama, Japan",
    award: "Best Paper Award on UAVs",
    thumbnail: "/images/publications/drone-racing-planner.png",
    links: { arxiv: "https://arxiv.org/abs/2309.06837" },
  },
  {
    id: "C.2",
    year: 2024,
    title:
      "Beyond the Visible: Jointly Attending to Spectral and Spatial Dimensions with HSI-Diffusion for the FINCH Spacecraft",
    authors: [{ name: "UTAT Space Systems (group authorship)" }],
    venue: "Small Satellite Conference",
    location: "Logan, Utah",
    thumbnail: "/images/publications/hsi-diffusion.jpg",
    links: { arxiv: "https://arxiv.org/abs/2406.10724" },
  },
  {
    id: "C.3",
    year: 2022,
    title: "FINCH: A Blueprint for Accessible and Scientifically Valuable Remote Sensing Missions",
    authors: [{ name: "UTAT Space Systems (group authorship)" }],
    venue: "Small Satellite Conference",
    location: "Logan, Utah",
    thumbnail: "/images/publications/finch-cubesat.png",
    links: { pdf: "https://digitalcommons.usu.edu/cgi/viewcontent.cgi?article=5247&context=smallsat" },
  },
];

export const projects: Project[] = [
  {
    title: "Long-Horizon Visual Memory for Robot Question Answering",
    period: "Sept 2026 – Present",
    description:
      "MASc research. Deciding which visual evidence a long-lived robot should keep so it can answer questions about fine details, like the text on a label, long after it saw them.",
    details:
      "Increasingly, robots deployed for months in the same warehouse or hospital need to answer questions about what they have seen, like \"What does the label on that box say?\", yet their memory must be written before anyone knows what will be asked. A robot with four cameras produces over a hundred images per second, so current systems keep about one frame per second and can miss the brief moment a label was close enough to read. I'm developing a memory that links scene views to the objects in them, and a learned model that estimates what each new observation adds to the views already stored for its object, so the memory can draw on every frame of every camera.",
  },
  {
    title: "LUNATIC: Illumination-Robust Features at the Lunar South Pole",
    period: "Sept 2026 – Present",
    description:
      "Developing a model that predicts which image regions will still look the same when the sun moves, so robots can choose features that stay re-detectable under the lunar south pole's long, moving shadows.",
    details:
      "The network sits on top of frozen DINOv2 features and, conditioned on the current and future sun direction, predicts how much each image patch will change. It is trained on lunar terrain rendered under many physically valid sun angles in a photorealistic lunar simulator. Used to re-rank keypoints from any detector, early results show substantially better re-detection under illumination change for detectors such as ORB, SIFT and SuperPoint.",
  },
  {
    title: "Transformer-Based Visual Odometry",
    subtitle: "Undergraduate thesis",
    period: "Sept 2025 – May 2026",
    description:
      "Investigated transformer-based monocular visual odometry, integrating geometric priors into learning-based architectures.",
    details:
      "Improved performance of state-of-the-art transformer-based VO models by incorporating pretrained depth through cross-attention mechanisms. Investigated the use of transformer models as a pose refinement step in classical VO pipelines.",
  },
  {
    title: "Inject3D",
    period: "2025",
    description:
      "A data augmentation pipeline that injected geometrically consistent 3D objects from Objaverse into paired LiDAR and camera scenes for anomaly detection research.",
    details:
      "Built an end-to-end pipeline using Blender to render and composite random 3D meshes into real-world driving scenes. Uses RANSAC ground-plane fitting, collision and occlusion checks, and IoU verification to ensure spatially consistent placements. Augments both the camera image and the LiDAR point cloud with labeled anomaly points. Supports KITTI and custom datasets with batch processing and Docker deployment.",
  },
  {
    title: "Autonomous Drone Racing",
    period: "May 2023 – Sept 2023",
    description:
      "Built a complete autonomous drone racing platform integrating visual-inertial localization and flight control.",
    details:
      "Optimized visual-inertial localization achieving 4x speedup in feature matching via point/line-based tracking, validated through real-world tests. Contributed to the development of a time-optimal drone racing planner that outperformed state-of-the-art results. Published at IEEE ICRA 2024 (Best Paper Award on UAVs).",
  },
];
