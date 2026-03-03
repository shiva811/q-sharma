
import { Experience, Education, Publication, Skill, Recommendation } from './types';

export const EXPERIENCES: Experience[] = [
  {
    id: '0',
    company: 'University of Nevada, Las Vegas',
    location: 'Las Vegas, United States',
    role: 'PhD Dissertation Research — ML Infrastructure for Prediction Market Trading',
    period: '01/2026 – Current',
    description: [
      'Distributed GPU Training Infrastructure: Designed and operated an AWS ParallelCluster (Slurm) with auto-scaling GPU queues (up to 4× NVIDIA A10G g5.xlarge SPOT instances) and CPU queues (up to 8× c6i.xlarge), with encrypted Amazon EFS shared storage mounted across all nodes and S3 data sync. Achieved $0 idle cost through aggressive scale-to-zero policies.',
      'Distributed ML Training & Orchestration: Implemented PyTorch DistributedDataParallel training (NCCL backend) with DistributedSampler, all-reduce gradient synchronization, and multi-GPU execution via Slurm job scripts. Trained LightGBM classifiers (AUC 0.95–0.98) and GeLU-activated MLPs with Optuna hyperparameter optimization, MLflow experiment tracking, and walk-forward temporal validation.',
      'High-Throughput Data Pipeline: Architected a production 24/7 streaming system processing 432 million events/day from 2,600+ prediction markets through Redpanda (Kafka) into AWS S3 (Parquet + Snappy) and TimescaleDB. Optimized for throughput with async I/O (asyncio + aiokafka + websockets), per-category buffering (10K messages or 5-min flush), and batch database inserts.',
      'Performance Optimization: Built a feature engineering pipeline using DuckDB (direct S3 queries) and Polars lazy evaluation, achieving 10× throughput improvement over Pandas. Computed 19 microstructure features—order book imbalance, VPIN, Kyle\'s Lambda, momentum, realized volatility—with point-in-time correct forward returns at 5 horizons.',
      'Observability & Reliability: Deployed end-to-end monitoring with Prometheus metrics, 6 Grafana dashboards (message rates, processing latency, connection health), and a 5-page Streamlit analytics dashboard. Implemented exponential backoff reconnection, crossed-book detection, and disk-queue failover on S3 failures.',
      'Containerized Deployment: Managed all services via Docker Compose with health checks, resource limits, and persistent volumes.'
    ]
  },
  {
    id: '1',
    company: '4casters.io',
    location: 'Las Vegas, United States',
    role: 'Quantitative Researcher',
    period: '25/05/2025 – 15/08/2025',
    description: [
      'Automated Betting & Market-Making Engine: Worked on the design and deployment of a market-making technique using machine learning and signal processing for all American sports and soccer.'
    ]
  },
  {
    id: '2',
    company: 'University of Nevada',
    location: 'Las Vegas, United States',
    role: 'Graduate Teaching Assistant',
    period: '08/2024 – Current',
    description: [
      'Taught the course CPE-200L - Computer Logic Design II Laboratory - FPGA programming, Assembly language.',
      'Took the course Machine Learning with applications - ECE703 - A.',
      'Took 21 credits, all 7 level (7 courses) in Spring 2025.'
    ]
  },
  {
    id: '3',
    company: 'Fraunhofer ITWM',
    location: 'Kaiserslautern, Germany',
    role: 'Scientific Research Associate - Financial Mathematics',
    period: '01/09/2022 – 08/2024',
    description: [
      'Partnered with StadtWerk Kaiserslautern to build an optimal execution model for energy trading.',
      'Collaborated closely with IPConcept (DZ Bank Luxembourg) to design models for Sharpe ratio, Jensen\'s ratio, and other metrics.',
      'Worked on the QuSAA project regarding portfolio optimization and Solvency Capital Requirement (SCR).',
      'Worked with RundV (German Insurance) on multi-criteria optimization methods for SCR.',
      'Worked on the Quant2AI project with DLR for end-to-end quantum machine learning pipelines.'
    ]
  },
  {
    id: '4',
    company: 'Masters Thesis',
    location: 'Crédit Agricole / University of Saarland',
    role: 'Hedging in Option Pricing using Quantum-Inspired Tensor Networks',
    period: '03/01/2022 – 01/09/2022',
    description: [
      'Worked with Crédit Agricole as business partner to research hedging and options pricing.',
      'Designed a new Tensor Neural Network architecture to solve the hedging problem.',
      'Results published in the form of two publications.'
    ]
  },
  {
    id: '5',
    company: 'Universität des Saarlandes',
    location: 'Saarbrücken, Germany',
    role: 'Graduate Teaching Assistant - Signalverarbeitung',
    period: '10/2021 – 03/2022',
    description: [
      'Basics of Signal Processing - Signal Processing Group (German Course).'
    ]
  },
  {
    id: '6',
    company: 'SES Satellites',
    location: 'Betzdorf, Luxembourg',
    role: 'Quantum Key Distribution and Post-Quantum Cryptography',
    period: '01/03/2021 – 31/08/2021',
    description: [
      'Worked on the QUARTZ project with the European Space Agency (ESA).',
      'Designed a satellite-based Quantum Key Distribution system for LuxQCI.',
      'Researched state-of-the-art Post-Quantum Cryptography methods for QKD pipeline integration.'
    ]
  },
  {
    id: '7',
    company: 'K-lens GmbH',
    location: 'Saarbrücken, Germany',
    role: 'Computer Vision Student Researcher',
    period: '01/01/2021 – 31/01/2022',
    description: [
      'Created HR-LR dataset from High resolution (HR) images by downsampling.',
      'Trained a Super-Resolution GAN to learn mapping from LR to HR.',
      'Outperformed Adobe results on super-resolution metrics.',
      'Worked on defect detection for an industrial use case using deep learning and signal processing.'
    ]
  },
  {
    id: '8',
    company: 'Functional Analysis Tutor',
    location: 'Saarbrücken, Germany',
    role: 'Youtuber / Post-graduate Tutor',
    period: '2021 (Ongoing)',
    description: [
      'Taught post-graduate level functional analysis and control theory via YouTube (mathedelic5778).'
    ]
  },
  {
    id: '9',
    company: 'Universität des Saarlandes',
    location: 'Saarbrücken, Germany',
    role: 'Graduate Teaching Assistant - Mathematik für Informatiker 1',
    period: '01/01/2021 – 03/2021',
    description: [
      'Mathematics for Computer Scientists.'
    ]
  },
  {
    id: '10',
    company: 'August-Wilhelm Scheer Institut GmbH',
    location: 'Saarbrücken, Germany',
    role: 'Reinforcement Learning Junior Researcher',
    period: '07/2020 – 31/12/2020',
    description: [
      'Worked at the intersection of Aerodynamic Shape Optimization and Deep Reinforcement Learning.',
      'Researched Automated Design Simulation, CFD Simulation, Missile and Aircraft Design.'
    ]
  },
  {
    id: '11',
    company: 'Universität des Saarlandes',
    location: 'Saarbrücken, Germany',
    role: 'Graduate Teaching Assistant - Digital Signal Processing',
    period: '05/05/2020 – 10/2020',
    description: [
      'Taught advanced concepts in Digital Signal Processing.'
    ]
  },
  {
    id: '12',
    company: 'DFKI',
    location: 'Saarbrücken, Germany',
    role: 'University Research Assistant',
    period: '01/08/2019 – 11/2019',
    description: [
      'Worked towards the digitization of handwritten medical records in French.',
      'Implemented segmentation modules for medical records using Python.'
    ]
  },
  {
    id: '13',
    company: 'UnitedHealth Group',
    location: 'Noida, India',
    role: 'Business Analyst',
    period: '07/2017 – 09/2018',
    description: [
      'Implemented end-to-end pipeline for Provider Feedback Synthesized Analysis.',
      'Worked on a POC for Revenue Cycle Denial Management using Graph Neural Networks.'
    ]
  },
  {
    id: '14',
    company: 'Fractal Analytics',
    location: 'Mumbai, India',
    role: 'Data Science Intern',
    period: '06/2015 – 08/2015',
    description: [
      'Worked on Customer Genomics to estimate behavioral attributes from credit card transactions.',
      'Designed a mathematical model to estimate qualitative attributes from data.'
    ]
  },
  {
    id: '15',
    company: 'University of Houston',
    location: 'Houston, United States',
    role: 'Summer Research Intern',
    period: '06/2014 – 08/2014',
    description: [
      'Learned the fundamentals of Deep Learning and their application to Face Verification.'
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'PhD in Electrical and Computer Engineering',
    institution: 'University of Nevada, Las Vegas',
    country: 'USA',
    period: '08/2024 – Current',
    link: 'https://www.unlv.edu/'
  },
  {
    degree: 'Masters in Mathematics and Computer Science',
    institution: 'University of Saarland',
    country: 'Germany',
    period: '10/2018 – 08/2022',
    link: 'https://www.uni-saarland.de/start.html'
  },
  {
    degree: 'European Master Certificate in Quantum Science and Technology',
    institution: 'European Union - Quantum Flagship Project',
    country: 'Europe',
    period: '10/2021 – 10/2022',
    details: 'EFEQT special one-year training program for which only 25 students were selected Europe-wide.',
    link: 'https://efeqt.eu/'
  },
  {
    degree: 'Bachelor of Technology, Mathematics and Computer Science',
    institution: 'Delhi Technological University',
    country: 'India',
    period: '08/2013 – 05/2017',
    link: 'https://www.exam.dtu.ac.in/index.htm'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    year: '2025',
    title: 'Toward Quantum Utility in Finance: A Robust Data-Driven Algorithm for Asset Clustering',
    journal: 'QUEST-IS 2025',
    type: 'Paper'
  },
  {
    year: '2026',
    title: 'Reviewer for the 19th International Conference on Gambling and Risk-Taking',
    journal: 'May 26-28, Las Vegas',
    type: 'Reviewer'
  },
  {
    year: '2025',
    title: 'Harnessing Market Memory: Adaptive Reinforcement Learning with Fractional Brownian Motion for Portfolio Optimization',
    journal: 'IEEE COMPSAC - 2025',
    authors: 'Shivam Sharma, Dr. Shahram Latifi, Dr. Pushkin Kachroo',
    type: 'Paper'
  },
  {
    year: '2025',
    title: 'Quantum Optimization, Machine Learning, Annealing, and Neural Networks',
    journal: 'Book Chapter on Quantum machine learning and optimization',
    type: 'Book Chapter',
    link: 'https://www.taylorfrancis.com/chapters/edit/10.1201/9781003537243-5/quantum-optimization-machine-learning-annealing-neural-networks-pascal-halffmann-shivam-sharma'
  },
  {
    year: '2025',
    title: 'Application of Quantum Computing in the Energy Industry, Decarbonization, and Sustainability',
    journal: 'Book Chapter on Quantum Optimization',
    type: 'Book Chapter',
    link: 'https://www.taylorfrancis.com/chapters/edit/10.1201/9781003537243-2/application-quantum-computing-energy-industry-decarbonization-sustainability-christoph-capellaro-rafael-martín-cuevas-guzmán-calleja-pascal-halffmann-shivam-sharma'
  },
  {
    year: '2024',
    title: 'Quadratic Unconstrained Binary Optimization Approach for Incorporating Solvency Capital into Portfolio Optimization',
    type: 'Paper'
  },
  {
    year: '2022',
    title: 'Quantum-Inspired Tensor Neural Networks for Option Pricing',
    type: 'Paper'
  },
  {
    year: '2022',
    title: 'Quantum-Inspired Tensor Neural Networks for Partial Differential Equations',
    type: 'Paper'
  },
  {
    year: '2021',
    title: 'A Comparative Study of PnP and Learning Approaches to Super-Resolution in a Real-World Setting',
    journal: '43rd DAGM German Conference on Pattern Recognition',
    type: 'Paper'
  },
  {
    year: '2017',
    title: 'Reinforcement Learning for Computing Power Grid Network Operating Functions',
    type: 'Paper'
  }
];

export const SKILLS: Skill[] = [
  {
    category: 'Technical',
    items: ['Quantitative Finance', 'Quantum Computing', 'Machine Learning', 'Signal Processing', 'FPGA Programming', 'Assembly', 'Python', 'Tensor Networks']
  },
  {
    category: 'Languages',
    items: ['English (Native)', 'Hindi (Native)', 'German (B1 Listening, A2 Reading/Writing)']
  }
];

export const RECOMMENDATIONS: Recommendation[] = [
  { name: 'Prof. Dietrich Klakow', title: 'Professor, University of Saarland', email: 'dietrich.klakow@lsv.uni-saarland.de' },
  { name: 'Prof. Mark Groves', title: 'Professor, University of Saarland', email: 'groves@math.uni-sb.de' },
  { name: 'Prof. Pushkin Kachroo', title: 'Professor, UNLV', email: 'pushkin@unlv.edu' },
  { name: 'Prof. Kumar Krishen', title: 'Senior Scientist, NASA (Adjunct Prof. Houston)', email: 'kumar.krishen-1@nasa.gov' },
  { name: 'Prof. P.B. Sharma', title: 'Founder VC, Delhi Technological University', email: 'pbsharma48@yahoo.co.in' },
  { name: 'Siddharth Uppal', title: 'Manager, Optum (UnitedHealth Group)', email: 'siddharth_uppal@optum.com' },
  { name: 'Prof. L.N. Das', title: 'Professor, Delhi Technological University', email: 'lndas@dce.ac.in' }
];
