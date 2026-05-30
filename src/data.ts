import { ResumeData } from "./types";

export const RESUME: ResumeData = {
  personal: {
    name: "Prranith Swargam",
    title: "Software Engineer & AI Researcher",
    tagline: "Building high-performance security frameworks, scalable ML pipelines, & distributed architectures.",
    email: "swargamprranith1@gmail.com",
    phone: "+91-9063011640",
    location: "Hyderabad, India",
    linkedin: "https://www.linkedin.com/in/prranith-swargam-a620a6334/",
    github: "https://github.com/Prranith",
    leetcode: "https://leetcode.com/u/prranith_swargam/",
    summary: "Software Engineering student with strong foundations in data structures, distributed systems, and applied AI. Experienced building scalable C++ applications, ML pipelines, and real-time systems with a focus on backend engineering, system design, and performance optimization."
  },

  projects: [
    {
      id: "med-discovery",
      title: "Gen-AI Medical Diagnosis & Drug Discovery Platform",
      tagline: "Deep Learning, MERN, AWS, AlphaFold, AutoDock",
      description: "Engineered an AI healthcare platform for 2D/3D tumor segmentation on 5,000+ CT scans with 92% precision, integrating protein visualization and molecular docking workflows. Enhanced generative drug discovery pipelines using RNN and Reinforcement Learning, SMILES masking, and ligand activity prediction, reducing candidate screening time by 60%.",
      tech: ["Generative AI", "Deep Learning", "MERN Stack", "AWS", "AlphaFold", "AutoDock", "RNN"],
      impact: "Reduced candidate drug screening time by 60% and achieved 92% tumor segmentation precision.",
      github: "https://drive.google.com/file/d/1dPI1o5CkbRgbB37OLQqqt-YwMz7httnZ/view",
      year: 2025
    },
    {
      id: "paddy-gee",
      title: "Realtime Paddy Segmentation using GEE",
      tagline: "U-Net, GEE, React Native, Flask, Sentinel-2",
      description: "Engineered an end-to-end geospatial ML pipeline for real-time paddy segmentation using U-Net on a custom 4,000+ satellite image dataset. Integrated Google Earth Engine with a React Native app for scalable agricultural analytics across 300+ km² farming regions, achieving 90% segmentation accuracy.",
      tech: ["U-Net", "Google Earth Engine", "React Native", "Flask", "Sentinel-2", "Geospatial ML"],
      impact: "Achieved 90% segmentation accuracy across 300+ km² agriculture mapping zones.",
      github: "https://drive.google.com/file/d/1xVdXxRwR6yEGuLdmAFcjNQ_I963vQVRC/view",
      year: 2025
    },
    {
      id: "ai-farming",
      title: "AI-Farming Intelligent Agriculture Platform",
      tagline: "ML, Deep Learning, Flask, Firebase, React Native",
      description: "Improved an AI-driven agriculture platform for crop yield prediction, rainfall forecasting, crop recommendation, disease detection, and land classification across 1,000+ test fields. Designed scalable monitoring workflows combining computer vision and geospatial analytics, reducing manual crop analysis time by 70%.",
      tech: ["Machine Learning", "Deep Learning", "Flask", "Firebase", "React Native", "Computer Vision"],
      impact: "Enabled automated analysis of 1,000+ test fields, cutting reporting time by 70%.",
      github: "https://drive.google.com/file/d/1porSHEnTOohk9_gzwVzc5dsy-4MTzOzQ/view",
      year: 2024
    },
    {
      id: "rover-seend",
      title: "SEEND Autonomous Delivery Rover",
      tagline: "Jetson Nano, OpenCV, LiDAR-SLAM, GPS, ArUco",
      description: "Built an autonomous delivery rover using computer vision, LiDAR-SLAM, GPS fusion, and ArUco-based navigation for real-time localization and path planning. Achieved 95% navigation success across 500m indoor/outdoor trials with low-cost obstacle avoidance and optimal pathfinding pipelines.",
      tech: ["Jetson Nano", "OpenCV", "LiDAR-SLAM", "GPS Fusion", "ArUco Marker Navigation", "C++", "Python"],
      impact: "Successfully navigated 95% of challenges across 500m mixed obstacle courses.",
      github: "https://github.com/Prranith/SEEND-Autonomous-Delivery-Rover",
      year: 2024
    }
  ],

  skills: {
    languages: ["C++", "Python", "Java", "JavaScript", "SQL"],
    computerScience: ["Data Structures & Algorithms", "System Design", "Computer Networks", "OS", "OOP", "DBMS"],
    aiml: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Generative AI", "RAG"],
    frameworksTools: ["TensorFlow", "Scikit-learn", "Flask", "Docker", "Kubernetes", "Jenkins", "Git"],
    cloudSystems: ["AWS", "CI/CD", "REST APIs", "Multithreading", "Linux", "GEE"]
  },

  experience: [
    {
      id: "cyberguard",
      company: "CyberGuard360",
      role: "Research & Development Intern",
      location: "Remote (Cybersecurity Systems Research)",
      duration: "Jan 2025 -- Jul 2025",
      summary: "Built the Sentinel360 - Advanced Network Monitor, a high-performance Windows security framework integrating kernel-level system monitoring with an intuitive PyQt analysis dashboard.",
      highlights: [
        "Built Advanced Network Monitor: integrated pcap/WFP packet inspection with ReadDirectoryChangesW system file monitoring.",
        "Engineered multithreaded logging subsystems in high-performance C++ for zero packet loss during peak times.",
        "Simulated enterprise-scale monitoring under 1 Gbps traffic, sustaining 500+ packets/second throughput and sub-10ms file event latency.",
        "Detected HTTP, DNS, and FTP traffic anomalies with a 95% threat detection rate."
      ],
      keyMetric: "Monitored 1 Gbps traffic with zero packet drops under 500+ pct/sec loads",
      projectLink: "https://drive.google.com/file/d/1GJkItKx2rdoslL9LEb-VQV-Sh6gNHZvY/view?usp=drive_link",
      certLink: "https://drive.google.com/drive/folders/185bwmUeJmlX1jimteuiPNze_E0gdguFt?usp=sharing"
    },
    {
      id: "amazon-ml",
      company: "Amazon ML Summer School 2025",
      role: "Selected Participant",
      location: "Remote",
      duration: "Aug 2025 -- Sep 2025",
      summary: "Selected among the top 3.7% of over 80,000 nationwide applicants for an intensive ML track focused on system design and training deep architectures.",
      highlights: [
        "Completed advanced curriculum in Deep Learning, NLP, computer vision, and recommender platforms.",
        "Specialized in distributed deep model training optimizations, hyperparameter tuning, and caching layers.",
        "Mentored by senior Amazon Applied Scientists on production-scale machine learning systems.",
        "Applied scalability principles and parallel inference pipelines on massive, noisy training datasets."
      ],
      keyMetric: "Selected in top 3.7% out of 80,000+ applicants nationwide",
      certLink: "https://drive.google.com/file/d/1uTTxbGarbYVfay3z2HEQrZYzwsPYzuPr/view?usp=sharing"
    }
  ],

  research: [
    {
      id: "research-paddy",
      title: "Leveraging Google Earth Engine for Paddy Field Segmentation",
      publisher: "CABI Digital Library, 2025",
      role: "Primary Author",
      summary: "Developed a U-Net based geospatial segmentation convolutional pipeline on Google Earth Engine for automated, large-scale paddy field mapping, achieving a 92% Intersection-over-Union (IoU) across 500+ km² of agricultural regions.",
      link: "https://www.cabidigitallibrary.org/doi/10.31220/agriRxiv.2025.00346"
    },
    {
      id: "research-sentinel",
      title: "Advanced Network Monitor: Sentinel360 -- Integrated Security Framework for Windows Servers",
      publisher: "TechRxiv, 2025",
      role: "Primary Author",
      summary: "Proposed and implemented Sentinel360, a holistic Windows security monitor combining network traffic sniffers and device file telemetry. Achieved a 95% threat detection accuracy across 50+ diverse attack scenarios and decreased overall false positives by 40%.",
      link: "https://www.techrxiv.org/users/911318/articles/1313340-advanced-network-monitor-a-novel-integrated-security-framework-for-windows-server-environments"
    }
  ],

  education: [
    {
      id: "kmit",
      degree: "B.Tech in Information Technology",
      field: "Information Technology",
      institution: "Keshav Memorial Institute of Technology",
      location: "Hyderabad, India",
      duration: "Aug 2023 -- Aug 2027",
      gpa: "GPA: 8.5/10",
      courses: ["Operating Systems", "Data Structures & Algorithms", "Artificial Intelligence", "Machine Learning", "Computer Networks", "Database Management Systems (DBMS)", "Object-Oriented Programming (OOP)"]
    }
  ],

  achievements: [
    {
      id: "lc-guardian",
      title: "LeetCode Guardian",
      organisation: "LeetCode",
      description: "Ranked in the global Top 1.02% with over 1,000+ DSA problems solved. Peak Contest Rating: 2177. Contest peaks of: Weekly Contest Ranks: 257, 360, 742, 788 | Biweekly Contest Ranks: 471, 606.",
      metric: "Top 1.02% globally with 1,000+ solved DSA",
      link: "https://leetcode.com/u/prranith_swargam/"
    },
    {
      id: "epitome",
      title: "Second Runner-Up -- Epitome National Hackathon",
      organisation: "GRIET, Hyderabad",
      description: "Secured third place in a national-level product hackathon focused on engineering impactful, real-world tech interventions.",
      metric: "3rd Place in National-Level Hackathon",
      link: "https://grietsdc.in/downloads/epitome25/meritcertificates/Epitome25HackathonRecognitionCertificatePrranithSwargam.pdf"
    },
    {
      id: "centific",
      title: "Premium Hackathon 2.0 Finalist",
      organisation: "Centific",
      description: "Shortlisted among 250 finalists selected out of 13,000+ nationwide applicants.",
      metric: "Selected in top 1.9% of all applicants"
    },
    {
      id: "cbse10",
      title: "District Rank 3 in Nizamabad",
      organisation: "CBSE India",
      description: "Achieved the third highest score in the official CBSE 10th Board examinations across the entire Nizamabad district of Telangana, India.",
      metric: "District Rank 3 out of thousands of board students",
      link: "https://drive.google.com/file/d/1fnc70PlZgOo9qCTnluGQPmvv9flEQOa0/view?usp=sharing"
    }
  ]
};
