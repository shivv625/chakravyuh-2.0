export interface CoordinatorAvatar {
  gender: 'm' | 'f';
  skin: string;
  hair: string;
  hairStyle?: string;
  shirtColor: string;
  accentColor?: string;
  attire: string;
  beard?: string;
  glasses?: boolean;
  bgType: 'garden' | 'trees' | 'campus' | 'studio';
}

export interface CoordinatorSocials {
  linkedin?: string;
  instagram?: string;
  portfolio?: string;
}

export interface Coordinator {
  id: number;
  serial: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  photoUrl?: string;
  photoPos?: string;
  photoScale?: number;
  avatar: CoordinatorAvatar;
  socials?: CoordinatorSocials;
  linkedin?: string;
  instagram?: string;
  portfolio?: string;
}

export const COORDINATORS: Coordinator[] = [
  {
    "id": 1,
    "serial": "C20 / 001",
    "name": "PRITISH KUMAR SAHOO",
    "role": "CHIEF ORGANIZER",
    "division": "COMMAND CORE",
    "bio": "Leads and oversees the entire organizational structure, holding overall authority over planning, decision-making, coordination, and execution. Directs all teams, manages key responsibilities, and ensures every operation aligns with the event's vision and objectives.",
    "photoUrl": "/organizers/photos/01.webp",
    "photoPos": "48% 18%",
    "photoScale": 1.35,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/pritish-kumar-sahoo-69754a311/",
      "instagram": "https://www.instagram.com/pritish8517?mdxt=MWdhd2x6YW51enE0NA==",
      "portfolio": "https://pritish-kumar-portfolio.vercel.app/"
    },
    "avatar": {
      "gender": "m",
      "skin": "#d6a17c",
      "hair": "#1d1918",
      "hairStyle": "shortSide",
      "beard": "stubble",
      "glasses": true,
      "attire": "patterned",
      "shirtColor": "#6e7f76",
      "bgType": "garden"
    }
  },
  {
    "id": 2,
    "serial": "C20 / 002",
    "name": "SAUMYARANJAN PATRA",
    "role": "OPERATIONS LEAD",
    "division": "OPERATIONS & MANAGEMENT",
    "bio": "Coordinates day-to-day operational activities, resource allocation, and task execution. Ensures all operational arrangements are completed efficiently and on schedule.",
    "photoUrl": "/organizers/photos/02.webp",
    "photoPos": "48% 43%",
    "photoScale": 1.55,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/saumya2005",
      "instagram": "https://www.instagram.com/saumyaranjan_patra_31",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d7a17d",
      "hair": "#1a1716",
      "hairStyle": "volumeTop",
      "beard": "light",
      "glasses": false,
      "attire": "tee",
      "shirtColor": "#2e2a27",
      "bgType": "trees"
    }
  },
  {
    "id": 3,
    "serial": "C20 / 003",
    "name": "ANIL KUMAR PARIDA",
    "role": "LEAD ORGANIZER",
    "division": "LEADERSHIP & STRATEGY",
    "bio": "Directs core event planning, cross-team alignment, and milestone execution to ensure every track and operational initiative delivers seamlessly.",
    "photoUrl": "/organizers/photos/03.webp",
    "photoPos": "52% 45%",
    "photoScale": 1.5,
    "socials": {
      "linkedin": "",
      "instagram": "",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d09b75",
      "hair": "#1a1716",
      "hairStyle": "shortSide",
      "beard": "none",
      "glasses": true,
      "attire": "blazer",
      "shirtColor": "#333944",
      "bgType": "studio"
    }
  },
  {
    "id": 4,
    "serial": "C20 / 004",
    "name": "OMM PRAKASH SAHU",
    "role": "GENERAL SECRETARY",
    "division": "ADMINISTRATION & COORDINATION",
    "bio": "Directing cross-team communication, official documentation, and campus administrative clearances.",
    "photoUrl": "/organizers/photos/04.webp",
    "photoPos": "48% 28%",
    "photoScale": 1.35,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/omm-prakash-sahu/",
      "instagram": "https://instagram.com/ommprakashsahu1234",
      "portfolio": "https://ommprakashsahu.vercel.app/"
    },
    "avatar": {
      "gender": "m",
      "skin": "#cf9974",
      "hair": "#1b1817",
      "hairStyle": "volumeTop",
      "beard": "boxed",
      "glasses": false,
      "attire": "tee",
      "shirtColor": "#1f2124",
      "bgType": "campus"
    }
  },
  {
    "id": 5,
    "serial": "C20 / 005",
    "name": "SIBSANKAR SAMAL",
    "role": "TECH HEAD",
    "division": "TECH & SYSTEMS",
    "bio": "Leads the technical team and oversees technology-related projects, platforms, and infrastructure. Ensures smooth technical execution, troubleshooting, and innovation in organizational activities.",
    "photoUrl": "/organizers/photos/05.webp",
    "photoPos": "50% 16%",
    "photoScale": 1.25,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/sibsankarsamal",
      "instagram": "https://www.instagram.com/ft.shivv/",
      "portfolio": "https://sibsankarportfolio.netlify.app/"
    },
    "avatar": {
      "gender": "m",
      "skin": "#c78e69",
      "hair": "#1a1716",
      "hairStyle": "curlyTop",
      "beard": "full",
      "glasses": true,
      "attire": "collar",
      "shirtColor": "#252930",
      "bgType": "trees"
    }
  },
  {
    "id": 6,
    "serial": "C20 / 006",
    "name": "BASISTH MISHRA",
    "role": "TECH HEAD",
    "division": "TECH & SYSTEMS",
    "bio": "Leads the technical team and oversees technology-related projects, platforms, and infrastructure. Ensures smooth technical execution, troubleshooting, and innovation in organizational activities.",
    "photoUrl": "/organizers/photos/06.webp",
    "photoPos": "50% 24%",
    "photoScale": 1,
    "socials": {
      "linkedin": "",
      "instagram": "https://www.instagram.com/basisth.mishra?srtk=MWN4dTBrZG1ibTcycQ==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#c68f6a",
      "hair": "#191615",
      "hairStyle": "textured",
      "beard": "boxed",
      "glasses": true,
      "attire": "tee",
      "shirtColor": "#22303c",
      "bgType": "studio"
    }
  },
  {
    "id": 7,
    "serial": "C20 / 007",
    "name": "TAPASWANI DAS",
    "role": "ALLIANCE LEAD",
    "division": "PARTNERSHIPS & ALLIANCES",
    "bio": "Establishes and maintains strategic partnerships with organizations, institutions, sponsors, and collaborators. Identifies collaboration opportunities to support organizational growth and initiatives.",
    "photoUrl": "/organizers/photos/07.webp",
    "photoPos": "52% 24%",
    "photoScale": 1.35,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/tapaswani-das-b4556b370?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/tapaswani_td?xtok=MWN5M3BudGM2eGozcg==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#dfa985",
      "hair": "#191516",
      "hairStyle": "longParted",
      "glasses": true,
      "attire": "casual",
      "shirtColor": "#1f242c",
      "bgType": "studio"
    }
  },
  {
    "id": 8,
    "serial": "C20 / 008",
    "name": "SAMBIT PRADHAN",
    "role": "DESIGN LEAD",
    "division": "DESIGN & VISUALS",
    "bio": "Leads the design team and manages the development of visual concepts and creative materials. Maintains design standards, assigns responsibilities, and ensures timely delivery of design requirements.",
    "photoUrl": "/organizers/photos/08.webp",
    "photoPos": "50% 24%",
    "photoScale": 1.1,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/sambit-pradhan-00ab73286?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/sambit.01?dlrf=MW00ejBmN2RhMjdjOA==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d59f79",
      "hair": "#1e1a18",
      "hairStyle": "textured",
      "beard": "light",
      "glasses": true,
      "attire": "hoodie",
      "shirtColor": "#4a3b2c",
      "bgType": "studio"
    }
  },
  {
    "id": 9,
    "serial": "C20 / 009",
    "name": "AYUSH YADAV",
    "role": "DESIGN LEAD",
    "division": "DESIGN & VISUALS",
    "bio": "Leads the design team and manages the development of visual concepts and creative materials. Maintains design standards, assigns responsibilities, and ensures timely delivery of design requirements.",
    "photoUrl": "/organizers/photos/09.webp",
    "photoPos": "50% 24%",
    "photoScale": 1.1,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/ayush-yadav-631774378?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/ayush_._.14_?cplk=NWMzaTdpZzczeWlq",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#c9926c",
      "hair": "#171515",
      "hairStyle": "shortFade",
      "beard": "stubble",
      "glasses": false,
      "attire": "collar",
      "shirtColor": "#2d4c54",
      "bgType": "campus"
    }
  },
  {
    "id": 10,
    "serial": "C20 / 010",
    "name": "BISWAJIT KUANAR",
    "role": "CREATIVE HEAD",
    "division": "CREATIVE DIRECTION",
    "bio": "Leads the creative team in developing innovative concepts, themes, and visual strategies. Ensures creativity, originality, and consistency across events and promotional activities.",
    "photoUrl": "/organizers/photos/10.webp",
    "photoPos": "48% 30%",
    "photoScale": 1.35,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/biswajit-kuanar-991762316?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "instagram": "https://www.instagram.com/itz_archis10?mdxt=dm8yZ20xZjNqY3ps&utm_source=qr",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d29c76",
      "hair": "#1b1817",
      "hairStyle": "shortFade",
      "beard": "stubble",
      "glasses": false,
      "attire": "patterned",
      "shirtColor": "#665847",
      "bgType": "garden"
    }
  },
  {
    "id": 11,
    "serial": "C20 / 011",
    "name": "DEBASISH SAHOO",
    "role": "CREATIVE HEAD",
    "division": "CREATIVE DIRECTION",
    "bio": "Leads the creative team in developing innovative concepts, themes, and visual strategies. Ensures creativity, originality, and consistency across events and promotional activities.",
    "photoUrl": "/organizers/photos/11.webp",
    "photoPos": "50% 24%",
    "photoScale": 1.1,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/debasish-sahoo-892210311?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/debasis.12345?cplk=MWg1aTQ3ZGdoZ2xybw==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#c58d68",
      "hair": "#1b1817",
      "hairStyle": "curlyTop",
      "beard": "boxed",
      "glasses": false,
      "attire": "hoodie",
      "shirtColor": "#263646",
      "bgType": "campus"
    }
  },
  {
    "id": 12,
    "serial": "C20 / 012",
    "name": "BANDHAN KUMAR SAHOO",
    "role": "CREATIVE GRAPHIC DESIGNER",
    "division": "GRAPHIC & DESIGN",
    "bio": "Designs visually appealing graphics, posters, banners, certificates, and promotional materials. Maintains visual consistency and communicates ideas through creative designs.",
    "photoUrl": "/organizers/photos/12.webp",
    "photoPos": "50% 60%",
    "photoScale": 1.75,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/bandhan-kumar-sahoo-85a6a1276",
      "instagram": "https://www.instagram.com/bandhannn___",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d19b76",
      "hair": "#1b1716",
      "hairStyle": "shortSide",
      "beard": "stubble",
      "glasses": true,
      "attire": "collar",
      "shirtColor": "#2c3f4a",
      "bgType": "studio"
    }
  },
  {
    "id": 13,
    "serial": "C20 / 013",
    "name": "SWETASNEHA PARIDA",
    "role": "PR LEAD",
    "division": "PUBLIC RELATIONS",
    "bio": "Shaping external partnerships, campus ambassador networks, and national media outreach.",
    "photoUrl": "/organizers/photos/13.webp",
    "photoPos": "52% 24%",
    "photoScale": 1.45,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/swetasneha-parida-89b98a328?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/sweta.sneha__01?mdxt=MWdxa3Zub21ianNqZg==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#e3b290",
      "hair": "#231a18",
      "hairStyle": "wavyOpen",
      "glasses": false,
      "attire": "ethnic",
      "shirtColor": "#d99ea7",
      "bgType": "garden"
    }
  },
  {
    "id": 14,
    "serial": "C20 / 014",
    "name": "RAGHUNANDAN SUBUDHI",
    "role": "OPERATIONS HEAD",
    "division": "OPERATIONS & LOGISTICS",
    "bio": "Supervises the overall operational framework, team coordination, and event execution. Ensures effective resource management, workflow planning, and timely completion of organizational objectives.",
    "photoUrl": "/organizers/photos/14.webp",
    "photoPos": "52% 28%",
    "photoScale": 1.85,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/raghunandan-subudhi-447310324?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/raghunandan_subudhi?obrf=c2J0YWx6Njd1MGZp",
      "portfolio": "https://69dbc06ba0d4b2cf301ca884--lustrous-capybara-a26378.netlify.app/"
    },
    "avatar": {
      "gender": "m",
      "skin": "#ca936e",
      "hair": "#181515",
      "hairStyle": "shortSide",
      "beard": "full",
      "glasses": true,
      "attire": "collar",
      "shirtColor": "#3a322c",
      "bgType": "studio"
    }
  },
  {
    "id": 15,
    "serial": "C20 / 015",
    "name": "ARPITA KUMARI DASH",
    "role": "PR LEAD",
    "division": "PUBLIC RELATIONS",
    "bio": "Drives public relations campaigns, media engagement, and strategic community outreach to amplify event visibility nationwide.",
    "photoUrl": "/organizers/photos/15.webp",
    "photoPos": "50% 24%",
    "photoScale": 1.15,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/arpita-kumari-dash-b46746364?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/arpitadash_3?vrfl=MTAxMjgwMWJnd3RqcA==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#e0ad89",
      "hair": "#1e1715",
      "hairStyle": "halfUp",
      "glasses": false,
      "attire": "ethnic",
      "shirtColor": "#46685e",
      "bgType": "garden"
    }
  },
  {
    "id": 16,
    "serial": "C20 / 016",
    "name": "MAHIMA DAS",
    "role": "OPERATIONS HEAD",
    "division": "OPERATIONS & LOGISTICS",
    "bio": "Supervises the overall operational framework, team coordination, and event execution. Ensures effective resource management, workflow planning, and timely completion of organizational objectives.",
    "photoUrl": "/organizers/photos/16.webp",
    "photoPos": "50% 22%",
    "photoScale": 1.3,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/mahima-das-425996277?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/_mk._.07__?vrfl=eXhxN2w1c2M4eGJw",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#e4b492",
      "hair": "#201815",
      "hairStyle": "wavyOpen",
      "glasses": false,
      "attire": "casual",
      "shirtColor": "#75483a",
      "bgType": "trees"
    }
  },
  {
    "id": 17,
    "serial": "C20 / 017",
    "name": "SUBHRA SARITA RATH",
    "role": "EXECUTIVE LEAD",
    "division": "EXECUTIVE MANAGEMENT",
    "bio": "Provides strategic direction and supervises key organizational activities and team performance. Coordinates with different departments to ensure smooth execution of responsibilities.",
    "photoUrl": "/organizers/photos/17.webp",
    "photoPos": "46% 48%",
    "photoScale": 1.65,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/subhrasarita-rath-aab63537b",
      "instagram": "https://www.instagram.com/rath_subhra_21?vrfl=MWt0cnF4dnhrcDg1OQ==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#e1af8d",
      "hair": "#211917",
      "hairStyle": "sleekBob",
      "glasses": false,
      "attire": "blazer",
      "shirtColor": "#392c24",
      "bgType": "studio"
    }
  },
  {
    "id": 18,
    "serial": "C20 / 018",
    "name": "BATAKRUSHNA DAS",
    "role": "MANAGING HEAD",
    "division": "MANAGEMENT & STRATEGY",
    "bio": "Supervises the overall operational framework, team coordination, and event execution. Ensures effective resource management, workflow planning, and timely completion of organizational objectives.",
    "photoUrl": "/organizers/photos/18.webp",
    "photoPos": "48% 22%",
    "photoScale": 1.4,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/batakrushna-das-3a8a7b338?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/_batakrushna_?rpxt=ZDc1ZWlyYjM3NjM3",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#ca926c",
      "hair": "#191616",
      "hairStyle": "shortSide",
      "beard": "full",
      "glasses": false,
      "attire": "hoodie",
      "shirtColor": "#36453b",
      "bgType": "trees"
    }
  },
  {
    "id": 19,
    "serial": "C20 / 019",
    "name": "CM SUSHREE ADYASHA",
    "role": "EXECUTIVE LEAD",
    "division": "EXECUTIVE MANAGEMENT",
    "bio": "Provides strategic direction and supervises key organizational activities and team performance. Coordinates with different departments to ensure smooth execution of responsibilities.",
    "photoUrl": "/organizers/photos/19.webp",
    "photoPos": "58% 60%",
    "photoScale": 1.9,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/adyasha-nayak-134b3b426",
      "instagram": "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=uzv022x",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#dca784",
      "hair": "#1b1514",
      "hairStyle": "bun",
      "glasses": true,
      "attire": "blazer",
      "shirtColor": "#574133",
      "bgType": "studio"
    }
  },
  {
    "id": 20,
    "serial": "C20 / 020",
    "name": "ASTIK AVIYAN MISHRA",
    "role": "OUTREACH LEAD",
    "division": "OUTREACH & ENGAGEMENT",
    "bio": "Manages external communication, networking, and promotional activities to increase organizational visibility. Builds relationships with potential collaborators and encourages wider participation.",
    "photoUrl": "/organizers/photos/20.webp",
    "photoPos": "46% 38%",
    "photoScale": 1.65,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/aviyan-astik",
      "instagram": "https://www.instagram.com/aviyan_astik/",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d49e78",
      "hair": "#1c1816",
      "hairStyle": "volumeTop",
      "beard": "light",
      "glasses": false,
      "attire": "collar",
      "shirtColor": "#4f4033",
      "bgType": "garden"
    }
  },
  {
    "id": 21,
    "serial": "C20 / 021",
    "name": "RUPALI ROOPDARSHINEE",
    "role": "EXECUTIVE LEAD",
    "division": "EXECUTIVE MANAGEMENT",
    "bio": "Provides strategic direction and supervises key organizational activities and team performance. Coordinates with different departments to ensure smooth execution of responsibilities.",
    "photoUrl": "/organizers/photos/21.webp",
    "photoPos": "48% 26%",
    "photoScale": 1.25,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/rupali-khuntia-24653a290?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://instagram.com/roopdarshinee.k",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#dfac89",
      "hair": "#1f1816",
      "hairStyle": "longParted",
      "glasses": true,
      "attire": "ethnic",
      "shirtColor": "#b97b3e",
      "bgType": "garden"
    }
  },
  {
    "id": 22,
    "serial": "C20 / 022",
    "name": "JYOTIRADITYA SAHU",
    "role": "OUTREACH LEAD",
    "division": "OUTREACH & ENGAGEMENT",
    "bio": "Manages external communication, networking, and promotional activities to increase organizational visibility. Builds relationships with potential collaborators and encourages wider participation.",
    "photoUrl": "/organizers/photos/22.webp",
    "photoPos": "50% 18%",
    "photoScale": 1.4,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/jyotiradityasahu",
      "instagram": "https://www.instagram.com/_adityaa_012_?xtok=MWNyb3hqd29zaWZ3eg==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d5a07b",
      "hair": "#1a1716",
      "hairStyle": "shortFade",
      "beard": "none",
      "glasses": true,
      "attire": "blazer",
      "shirtColor": "#3d2f28",
      "bgType": "campus"
    }
  },
  {
    "id": 23,
    "serial": "C20 / 023",
    "name": "SWATI SUCHARITA",
    "role": "MASTER OF CEREMONIES",
    "division": "CEREMONIAL AFFAIRS",
    "bio": "Anchoring the opening conclave, midnight checkpoints, and grand finale awards ceremony.",
    "photoUrl": "/organizers/photos/23.webp",
    "photoPos": "48% 44%",
    "photoScale": 1.75,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/swati-sucharita-11609b342?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "instagram": "https://www.instagram.com/swatisucharita._?knvt=MWp3ajdqZGt0c3Q3eQ==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#d8a380",
      "hair": "#181414",
      "hairStyle": "halfUp",
      "glasses": false,
      "attire": "saree",
      "shirtColor": "#a8242e",
      "accentColor": "#25497d",
      "bgType": "campus"
    }
  },
  {
    "id": 24,
    "serial": "C20 / 024",
    "name": "BINAY NAYAK",
    "role": "OUTREACH LEAD",
    "division": "OUTREACH & ENGAGEMENT",
    "bio": "Manages external communication, networking, and promotional activities to increase organizational visibility. Builds relationships with potential collaborators and encourages wider participation.",
    "photoUrl": "/organizers/photos/24.webp",
    "photoPos": "50% 34%",
    "photoScale": 1.1,
    "socials": {
      "linkedin": "",
      "instagram": "https://www.instagram.com/__._.error.___0?psln=MWs3amlkNmxob29rbA==",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#c78e69",
      "hair": "#171414",
      "hairStyle": "curlyTop",
      "beard": "stubble",
      "glasses": false,
      "attire": "patterned",
      "shirtColor": "#5b6456",
      "bgType": "trees"
    }
  },
  {
    "id": 25,
    "serial": "C20 / 025",
    "name": "SUBHALAXMI NAYAK",
    "role": "CULTURAL LEAD",
    "division": "CULTURAL AFFAIRS",
    "bio": "Plans and coordinates cultural events, performances, and artistic activities. Encourages student participation while promoting cultural diversity and creativity.",
    "photoUrl": "/organizers/photos/25.webp",
    "photoPos": "50% 34%",
    "photoScale": 1.4,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/subhalaxmi-nayak-803779450",
      "instagram": "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=u2jafin",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#e3b391",
      "hair": "#221a17",
      "hairStyle": "longParted",
      "glasses": true,
      "attire": "saree",
      "shirtColor": "#7e3b46",
      "accentColor": "#c89d54",
      "bgType": "studio"
    }
  },
  {
    "id": 26,
    "serial": "C20 / 026",
    "name": "HARI OM KUMAR SAH",
    "role": "DIGITAL MEDIA LEAD",
    "division": "DIGITAL & MEDIA",
    "bio": "Manages the organization's digital presence across social media platforms and online channels. Plans content strategies, handles promotions, and ensures consistent digital engagement.",
    "photoUrl": "/organizers/photos/26.webp",
    "photoPos": "50% 48%",
    "photoScale": 1.35,
    "socials": {
      "linkedin": "",
      "instagram": "https://www.instagram.com/hariom.1155?vrfl=bHE1ZTA2a2NlamI1",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#d29e79",
      "hair": "#191615",
      "hairStyle": "shortSide",
      "beard": "light",
      "glasses": false,
      "attire": "hoodie",
      "shirtColor": "#2e4152",
      "bgType": "campus"
    }
  },
  {
    "id": 27,
    "serial": "C20 / 027",
    "name": "BHAGYASHREE BISWAL",
    "role": "CULTURAL LEAD",
    "division": "CULTURAL AFFAIRS",
    "bio": "Plans and coordinates cultural events, performances, and artistic activities. Encourages student participation while promoting cultural diversity and creativity.",
    "photoUrl": "/organizers/photos/27.webp",
    "photoPos": "52% 40%",
    "photoScale": 1.45,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/bhagyashree-biswal-1b36123aa",
      "instagram": "https://www.instagram.com/_.bhagyashree.__30",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#db9f7c",
      "hair": "#191413",
      "hairStyle": "bun",
      "glasses": false,
      "attire": "ethnic",
      "shirtColor": "#8a4b53",
      "bgType": "studio"
    }
  },
  {
    "id": 28,
    "serial": "C20 / 028",
    "name": "TAPAS RANJAN BEHERA",
    "role": "EVENT COORDINATOR",
    "division": "EVENT & LOGISTICS",
    "bio": "Manages the day-to-day coordination and execution of event operations. Works closely with all teams, handles logistical arrangements, and ensures seamless communication and smooth event execution.",
    "photoUrl": "/organizers/photos/28.webp",
    "photoPos": "50% 22%",
    "photoScale": 1.5,
    "socials": {
      "linkedin": "https://www.linkedin.com/in/build-with-tapas",
      "instagram": "https://www.instagram.com/official_tapas",
      "portfolio": ""
    },
    "avatar": {
      "gender": "m",
      "skin": "#cb936e",
      "hair": "#1b1817",
      "hairStyle": "volumeTop",
      "beard": "stubble",
      "glasses": true,
      "attire": "collar",
      "shirtColor": "#42372e",
      "bgType": "trees"
    }
  },
  {
    "id": 29,
    "serial": "C20 / 029",
    "name": "TANISHK KUMARI",
    "role": "PROGRAM LEAD",
    "division": "PROGRAM MANAGEMENT",
    "bio": "Oversees the planning, structuring, and execution of all event programs and activities. Leads program-related teams, ensures smooth coordination, and maintains the quality and timely delivery of every scheduled activity.",
    "photoUrl": "/organizers/photos/29.webp",
    "photoPos": "50% 24%",
    "photoScale": 1.25,
    "socials": {
      "linkedin": "",
      "instagram": "https://www.instagram.com/tanishq_bhadani_31?obrf=M3Rmb3VsYzFoamlm",
      "portfolio": ""
    },
    "avatar": {
      "gender": "f",
      "skin": "#e2b28f",
      "hair": "#201816",
      "hairStyle": "wavyOpen",
      "glasses": true,
      "attire": "blazer",
      "shirtColor": "#2f333a",
      "bgType": "studio"
    }
  }
];

function shadeColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const clamp = (val: number) => Math.max(0, Math.min(255, val));
  const r = clamp((num >> 16) + amount);
  const g = clamp(((num >> 8) & 0x00ff) + amount);
  const b = clamp((num & 0x0000ff) + amount);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function buildPortraitSvg(coordinator: Coordinator, idPrefix = 'card'): string {
  const { id, avatar } = coordinator;
  const clipId = `avatar-clip-${idPrefix}-${id}`;
  const bgGradId = `avatar-bg-${idPrefix}-${id}`;
  const skinShadow = shadeColor(avatar.skin, -22);
  const skinHighlight = shadeColor(avatar.skin, 12);
  const shirtDark = shadeColor(avatar.shirtColor, -22);
  const accent = avatar.accentColor || '#d4a84f';

  let bgMarkup = '';
  if (avatar.bgType === 'garden') {
    bgMarkup = `
      <rect width="120" height="120" fill="url(#${bgGradId})" />
      <circle cx="24" cy="28" r="24" fill="#89a45f" opacity="0.55" />
      <circle cx="96" cy="34" r="28" fill="#6f8e48" opacity="0.5" />
      <ellipse cx="60" cy="108" rx="68" ry="26" fill="#7c9652" opacity="0.45" />
      <circle cx="48" cy="20" r="14" fill="#fff6d1" opacity="0.45" />
    `;
  } else if (avatar.bgType === 'trees') {
    bgMarkup = `
      <rect width="120" height="120" fill="url(#${bgGradId})" />
      <circle cx="18" cy="40" r="22" fill="#5e7644" opacity="0.48" />
      <circle cx="102" cy="44" r="24" fill="#4f6638" opacity="0.48" />
      <rect x="14" y="60" width="6" height="50" fill="#6d5642" opacity="0.32" />
      <rect x="98" y="64" width="6" height="46" fill="#6d5642" opacity="0.32" />
    `;
  } else if (avatar.bgType === 'campus') {
    bgMarkup = `
      <rect width="120" height="120" fill="url(#${bgGradId})" />
      <rect x="10" y="54" width="28" height="58" rx="2" fill="#d9ccb9" opacity="0.55" />
      <rect x="82" y="48" width="30" height="64" rx="2" fill="#cfc0ab" opacity="0.5" />
      <circle cx="96" cy="26" r="18" fill="#8aa164" opacity="0.4" />
    `;
  } else {
    bgMarkup = `
      <rect width="120" height="120" fill="url(#${bgGradId})" />
      <circle cx="60" cy="44" r="46" fill="#ffffff" opacity="0.16" />
    `;
  }

  const bgColors =
    {
      garden: ['#dce7be', '#b5ca8d'],
      trees: ['#d9e0cc', '#a9b798'],
      campus: ['#e7decb', '#cbbfa8'],
      studio: ['#e5dac8', '#c8b8a2'],
    }[avatar.bgType] || ['#e5dac8', '#c8b8a2'];

  let backHair = '';
  if (avatar.gender === 'f') {
    if (avatar.hairStyle === 'sleekBob') {
      backHair = `<path d="M33 44 C30 68 32 88 38 96 L82 96 C88 88 90 68 87 44 Z" fill="${avatar.hair}" />`;
    } else if (avatar.hairStyle === 'bun') {
      backHair = `
        <circle cx="60" cy="20" r="12" fill="${avatar.hair}" />
        <path d="M37 44 C36 62 39 74 44 80 L76 80 C81 74 84 62 83 44 Z" fill="${avatar.hair}" />
      `;
    } else {
      backHair = `<path d="M32 42 C28 68 29 94 35 112 L85 112 C91 94 92 68 88 42 Z" fill="${avatar.hair}" />`;
    }
  }

  let attireMarkup = `
    <path d="M20 122 C22 93 38 86 60 86 C82 86 98 93 100 122 Z" fill="${avatar.shirtColor}" />
  `;
  if (avatar.attire === 'patterned') {
    attireMarkup += `
      <path d="M34 96 L46 120 M50 92 L62 120 M70 92 L82 120" stroke="${shadeColor(avatar.shirtColor, 26)}" stroke-width="3" opacity="0.45" />
      <path d="M47 86 L60 99 L73 86" fill="none" stroke="${shirtDark}" stroke-width="2.2" />
    `;
  } else if (avatar.attire === 'blazer' || avatar.attire === 'collar') {
    attireMarkup += `
      <path d="M46 86 L60 112 L74 86 Z" fill="#f7efe2" />
      <path d="M44 87 L56 112 L48 122 M76 87 L64 112 L72 122" fill="none" stroke="${shirtDark}" stroke-width="2.6" />
    `;
  } else if (avatar.attire === 'saree') {
    attireMarkup += `
      <path d="M26 122 L78 88 L96 104 L68 122 Z" fill="${accent}" opacity="0.92" />
      <path d="M26 122 L78 88" stroke="#e5c67b" stroke-width="1.8" />
    `;
  } else if (avatar.attire === 'ethnic') {
    attireMarkup += `
      <path d="M48 86 L60 104 L72 86" fill="none" stroke="#f2dfb8" stroke-width="2.2" />
      <line x1="60" y1="104" x2="60" y2="122" stroke="#f2dfb8" stroke-width="1.6" opacity="0.7" />
    `;
  } else if (avatar.attire === 'hoodie') {
    attireMarkup += `
      <path d="M38 89 Q60 102 82 89" fill="none" stroke="${shirtDark}" stroke-width="4" stroke-linecap="round" />
      <line x1="52" y1="97" x2="52" y2="116" stroke="#efe4cf" stroke-width="1.6" />
      <line x1="68" y1="97" x2="68" y2="116" stroke="#efe4cf" stroke-width="1.6" />
    `;
  } else {
    attireMarkup += `
      <path d="M47 86 Q60 98 73 86" fill="none" stroke="${shirtDark}" stroke-width="2.4" />
    `;
  }

  let frontHair = '';
  if (avatar.gender === 'm') {
    if (avatar.hairStyle === 'curlyTop') {
      frontHair = `
        <path d="M38 48 C36 28 45 20 60 20 C75 20 84 28 82 48 C78 36 68 33 60 35 C52 33 42 36 38 48 Z" fill="${avatar.hair}" />
        <circle cx="48" cy="27" r="6" fill="${avatar.hair}" />
        <circle cx="60" cy="24" r="6.5" fill="${avatar.hair}" />
        <circle cx="71" cy="27" r="6" fill="${avatar.hair}" />
      `;
    } else if (avatar.hairStyle === 'volumeTop') {
      frontHair = `
        <path d="M38 49 C37 26 48 18 63 19 C77 20 84 30 82 49 C78 37 68 33 56 35 C47 36 41 40 38 49 Z" fill="${avatar.hair}" />
      `;
    } else if (avatar.hairStyle === 'shortFade') {
      frontHair = `
        <path d="M39 48 C39 27 47 22 60 22 C73 22 81 27 81 48 C77 35 69 32 60 32 C51 32 43 35 39 48 Z" fill="${avatar.hair}" />
      `;
    } else {
      frontHair = `
        <path d="M38 49 C37 27 47 21 60 21 C73 21 83 27 82 49 C78 37 69 33 59 35 C50 37 43 38 38 49 Z" fill="${avatar.hair}" />
      `;
    }
  } else {
    if (avatar.hairStyle === 'halfUp') {
      frontHair = `
        <path d="M37 49 C38 27 48 21 60 21 C72 21 82 27 83 49 C77 36 69 33 60 35 C51 33 43 36 37 49 Z" fill="${avatar.hair}" />
      `;
    } else {
      frontHair = `
        <path d="M36 52 C36 27 47 21 60 21 C73 21 84 27 84 52 C79 38 68 32 60 36 C52 32 41 38 36 52 Z" fill="${avatar.hair}" />
      `;
    }
  }

  let beardMarkup = '';
  if (avatar.beard === 'full') {
    beardMarkup = `
      <path d="M41 56 C41 72 49 81 60 81 C71 81 79 72 79 56 C76 64 70 67 60 67 C50 67 44 64 41 56 Z" fill="${avatar.hair}" opacity="0.82" />
    `;
  } else if (avatar.beard === 'boxed') {
    beardMarkup = `
      <path d="M42 60 C44 73 51 79 60 79 C69 79 76 73 78 60 C74 66 68 69 60 69 C52 69 46 66 42 60 Z" fill="${avatar.hair}" opacity="0.58" />
    `;
  } else if (avatar.beard === 'stubble' || avatar.beard === 'light') {
    beardMarkup = `
      <path d="M43 62 C46 73 52 78 60 78 C68 78 74 73 77 62 C72 68 66 71 60 71 C54 71 48 68 43 62 Z" fill="${avatar.hair}" opacity="0.28" />
      <path d="M53 63 Q60 61 67 63" stroke="${avatar.hair}" stroke-width="1.8" opacity="0.5" fill="none" stroke-linecap="round" />
    `;
  }

  const glassesMarkup = avatar.glasses
    ? `
      <g stroke="#2a221d" stroke-width="1.4" fill="rgba(255,255,255,0.12)">
        <rect x="44" y="47" width="13" height="9" rx="3" />
        <rect x="63" y="47" width="13" height="9" rx="3" />
        <line x1="57" y1="51" x2="63" y2="51" />
      </g>
    `
    : '';

  const mouthColor = avatar.gender === 'f' ? '#a65550' : '#8c4d44';

  return `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${coordinator.name}">
      <defs>
        <clipPath id="${clipId}">
          <circle cx="60" cy="60" r="59" />
        </clipPath>
        <linearGradient id="${bgGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgColors[0]}" />
          <stop offset="100%" stop-color="${bgColors[1]}" />
        </linearGradient>
      </defs>
      <g clip-path="url(#${clipId})">
        ${bgMarkup}
        ${backHair}
        <rect x="52" y="72" width="16" height="19" rx="6" fill="${skinShadow}" />
        ${attireMarkup}
        <ellipse cx="40" cy="54" rx="3.4" ry="5.5" fill="${skinShadow}" />
        <ellipse cx="80" cy="54" rx="3.4" ry="5.5" fill="${skinShadow}" />
        <path d="M41 44 C41 31 49 26 60 26 C71 26 79 31 79 44 L79 56 C79 70 70 78 60 78 C50 78 41 70 41 56 Z" fill="${avatar.skin}" />
        <ellipse cx="60" cy="40" rx="14" ry="8" fill="${skinHighlight}" opacity="0.22" />
        ${beardMarkup}
        <path d="M46 46 Q51 43.5 55.5 45.5" stroke="#241c18" stroke-width="1.6" fill="none" stroke-linecap="round" />
        <path d="M64.5 45.5 Q69 43.5 74 46" stroke="#241c18" stroke-width="1.6" fill="none" stroke-linecap="round" />
        <circle cx="51" cy="51.5" r="2.1" fill="#231915" />
        <circle cx="69" cy="51.5" r="2.1" fill="#231915" />
        <circle cx="51.6" cy="50.9" r="0.6" fill="#ffffff" />
        <circle cx="69.6" cy="50.9" r="0.6" fill="#ffffff" />
        <path d="M60 51 L58.8 58.5 Q60 60 62 58.5" stroke="${skinShadow}" stroke-width="1.3" fill="none" stroke-linecap="round" />
        <path d="M54 65.5 Q60 70.5 66 65.5" stroke="${mouthColor}" stroke-width="1.7" fill="none" stroke-linecap="round" />
        ${glassesMarkup}
        ${frontHair}
      </g>
    </svg>
  `;
}
