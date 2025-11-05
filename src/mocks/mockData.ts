export interface Vaccine {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  doses: number;
  interval: string;
  effectiveness: string;
  overview: string;
  manufacturer: string;
  preventable_diseases: string[];
  age_recommendations: string;
  precautions: string[];
  contraindications: string[];
  side_effects: string[];
  storage_requirements: string;
  schedule: string[];
  compatibility_with_other_vaccines: string;
  benefits: string[];
  whoShouldGet: string[];
}

export const vaccines: Vaccine[] = [
  {
    id: 1,
    name: "COVID-19 Vaccine",
    category: "Viral Protection",
    description: "Protection against COVID-19 and its variants",
    image: "/covid-vaccine.png",
    doses: 3,
    interval: "2-4 weeks",
    effectiveness: "95%",
    overview: "The COVID-19 vaccine is a safe and effective way to protect yourself and your community against the COVID-19 virus and its variants.",
    manufacturer: "Moderna & Pfizer",
    preventable_diseases: ["COVID-19", "Delta variant", "Omicron variants"],
    age_recommendations: "18+, booster for 12+",
    precautions: [
      "Monitor for severe allergic reactions",
      "Monitor heart inflammation in young adults",
      "Wait 14 days from other vaccines",
    ],
    contraindications: [
      "Severe allergic reaction to any component",
      "Myocarditis/pericarditis history",
      "Active COVID-19 infection",
    ],
    side_effects: ["Arm soreness at injection site", "Fatigue", "Headache", "Muscle aches", "Low-grade fever (rare)"],
    storage_requirements: "Ultra-cold freezer (-80°C to -60°C) or refrigerator (2-8°C)",
    schedule: ["Primary series: 0, 3 weeks", "Booster: 6 months after primary"],
    compatibility_with_other_vaccines: "Can be given with flu, pneumococcal, and RSV vaccines at different injection sites",
    benefits: [
      "Prevents COVID-19 infection",
      "Reduces severe illness risk",
      "Protects vulnerable populations",
      "Community immunity support",
      "Travel enabled",
    ],
    whoShouldGet: [
      "All adults 18+",
      "Teenagers 12-17",
      "Immunocompromised individuals",
      "Healthcare workers",
      "Elderly (60+)",
    ],
  },
  {
    id: 2,
    name: "Influenza Vaccine",
    category: "Seasonal",
    description: "Annual protection against flu viruses",
    image: "/flu-vaccine.jpg",
    doses: 1,
    interval: "Annual",
    effectiveness: "90%",
    overview: "Annual protection against seasonal flu viruses",
    manufacturer: "Sanofi, Seqirus, GSK",
    preventable_diseases: ["Influenza Type A", "Influenza Type B", "Seasonal flu"],
    age_recommendations: "6 months and older",
    precautions: [
      "May cause mild fever in children",
      "Wait 2 weeks after live vaccines",
      "Guillain-Barré syndrome history consultation",
    ],
    contraindications: [
      "Severe egg allergy",
      "History of Guillain-Barré syndrome",
      "Severe allergic reaction to components",
    ],
    side_effects: ["Soreness at injection site", "Low-grade fever", "Muscle aches", "Fatigue"],
    storage_requirements: "Refrigerator (2-8°C)",
    schedule: ["Single annual dose", "Children first year: 2 doses 4 weeks apart"],
    compatibility_with_other_vaccines: "Can be given simultaneously with COVID-19, pneumococcal, and RSV vaccines",
    benefits: [
      "Reduces flu transmission",
      "Prevents hospitalization",
      "Protects elderly and children",
      "Decreases complications",
      "Community protection",
    ],
    whoShouldGet: [
      "All adults",
      "Children 6 months+",
      "Pregnant women",
      "Healthcare workers",
      "Elderly and chronically ill",
    ],
  },
  {
    id: 3,
    name: "MMR Vaccine",
    category: "Childhood",
    description: "Protection against Measles, Mumps, Rubella",
    image: "/mmr-vaccine.jpg",
    doses: 2,
    interval: "4 weeks",
    effectiveness: "97%",
    overview: "Protection against Measles, Mumps, and Rubella",
    manufacturer: "Merck",
    preventable_diseases: ["Measles", "Mumps", "Rubella", "Congenital rubella syndrome"],
    age_recommendations: "12 months, booster at 4-6 years",
    precautions: [
      "Live vaccine, avoid pregnancy for 4 weeks",
      "Immunocompromised individuals need medical consultation",
      "Thrombocytopenia history consultation",
    ],
    contraindications: [
      "Pregnancy",
      "Severe immunocompromise",
      "Severe allergic reaction to gelatin or neomycin",
      "Recent blood transfusion",
    ],
    side_effects: ["Fever", "Rash", "Joint pain (especially in women)", "Temporary swelling of lymph nodes"],
    storage_requirements: "Freezer (-15°C or colder) or refrigerator (2-8°C)",
    schedule: ["First dose: 12-15 months", "Second dose: 4-6 years"],
    compatibility_with_other_vaccines: "Wait 4 weeks between other live vaccines. Can be given with inactivated vaccines at different sites",
    benefits: [
      "Prevents measles complications",
      "Stops mumps infection",
      "Prevents congenital rubella",
      "Community herd immunity",
      "Lifelong protection",
    ],
    whoShouldGet: [
      "All children 12+ months",
      "Healthcare workers",
      "Travelers",
      "Immunocompetent adults without evidence of immunity",
    ],
  },
  {
    id: 4,
    name: "Tetanus Vaccine",
    category: "Boosters",
    description: "Protection against Tetanus and Diphtheria",
    image: "/tetanus-vaccine.jpg",
    doses: 1,
    interval: "10 years",
    effectiveness: "95%",
    overview: "Essential protection against tetanus and diphtheria infections",
    manufacturer: "Sanofi Pasteur, GSK",
    preventable_diseases: ["Tetanus", "Diphtheria", "Pertussis (Tdap)"],
    age_recommendations: "All ages, boosters every 10 years",
    precautions: [
      "Previous severe reaction to vaccine",
      "Guillain-Barré syndrome history",
      "Moderate to severe illness",
    ],
    contraindications: [
      "Severe allergic reaction to vaccine components",
      "Encephalopathy within 7 days of previous dose",
    ],
    side_effects: ["Pain at injection site", "Redness and swelling", "Mild fever", "Headache"],
    storage_requirements: "Refrigerator (2-8°C)",
    schedule: ["Primary series in childhood", "Booster every 10 years"],
    compatibility_with_other_vaccines: "Can be given with most other vaccines at different sites",
    benefits: [
      "Prevents tetanus lockjaw",
      "Protects against diphtheria",
      "Wound protection",
      "Travel safety",
      "Occupational protection",
    ],
    whoShouldGet: [
      "All adults and children",
      "Healthcare workers",
      "Outdoor workers",
      "Travelers",
      "Anyone with wounds",
    ],
  },
  {
    id: 5,
    name: "HPV Vaccine",
    category: "Preventive",
    description: "Protection against HPV-related cancers",
    image: "/hpv-vaccine.jpg",
    doses: 2,
    interval: "6-12 months",
    effectiveness: "99%",
    overview: "Highly effective protection against human papillomavirus and related cancers",
    manufacturer: "Merck, GSK",
    preventable_diseases: ["Cervical cancer", "Genital warts", "Anal cancer", "Throat cancer"],
    age_recommendations: "9-26 years, up to 45 with doctor consultation",
    precautions: [
      "Pregnancy (delay until after delivery)",
      "Moderate to severe illness",
      "Previous allergic reaction",
    ],
    contraindications: [
      "Severe allergic reaction to vaccine components",
      "Severe allergic reaction to previous dose",
    ],
    side_effects: ["Pain at injection site", "Swelling", "Redness", "Dizziness", "Nausea"],
    storage_requirements: "Refrigerator (2-8°C)",
    schedule: ["2 doses 6-12 months apart (ages 9-14)", "3 doses over 6 months (ages 15+)"],
    compatibility_with_other_vaccines: "Can be given with other vaccines at different injection sites",
    benefits: [
      "Prevents cervical cancer",
      "Reduces genital warts",
      "Protects against multiple cancers",
      "Long-lasting immunity",
      "Community protection",
    ],
    whoShouldGet: [
      "Adolescents 11-12 years",
      "Young adults up to 26",
      "Adults 27-45 (with consultation)",
      "Both males and females",
    ],
  },
];
