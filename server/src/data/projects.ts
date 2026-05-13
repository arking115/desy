export interface Project {
  years: string
  title: string
  description: string
  badge?: string
}

export const projects: Project[] = [
  {
    years: '2024 – 2026',
    title: 'Cybersecurity Seminars',
    description: 'TUCN project funded by the Google.org Cybersecurity Seminars Program.',
    badge: 'active',
  },
  {
    years: '2024 – 2025',
    title: 'FortifyAI',
    description:
      'Enhancing Efficiency, Reliability, and Security through Integrated HW-SW Co-Design for AI Algorithms (Ro-Fr Bilateral Cooperation).',
    badge: 'active',
  },
  {
    years: '2021 – 2023',
    title: 'Inno-EUt+',
    description: 'The Innovative European University of Technology — a HEI Initiative project.',
  },
  {
    years: '2018 – 2020',
    title: 'ROBIN',
    description:
      'Robots and Society: Cognitive Systems for Personal Robots and Autonomous Vehicles.',
  },
  {
    years: '2014 – 2017',
    title: 'F2S',
    description:
      'SCADA Federation, Collaborative Instrument for Water Management — Someș River Pilot Application.',
  },
  {
    years: '2013 – 2016',
    title: 'Autonomous Drone Maintenance',
    description:
      'Use of commercial drones for autonomous maintenance services in railways (cooperation with Siemens).',
  },
  {
    years: '2014 – 2015',
    title: 'Next Generation Brained City',
    description:
      'Cluj-Napoca: Software design for next-generation service monitoring in a smart city context.',
  },
  {
    years: '2013 – 2017',
    title: 'ProSEco',
    description: 'Collaborative environment for design of AmI enhanced product-services.',
  },
  {
    years: '2013 – 2014',
    title: 'CyClose',
    description: 'Designing Cloud-based Self-healing Cyber-Physical Systems.',
  },
]
