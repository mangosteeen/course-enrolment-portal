const diplomas = [
  {
    id: "information-technology",
    name: "Information Technology Diploma",
    modules: [
      {
        id: "c218",
        code: "C218",
        name: "UI/UX Design for Apps",
        desc:
          "Students will be equipped with knowledge in User Experience (UX) design in areas such as requirement gathering, creating and analysis of User Interfaces (UI).",
        lecturer: {
          name: "Azhar Kamar",
          role: "Lecturer",
        },
      },
      {
        id: "c346",
        code: "C346",
        name: "Mobile App Development",
        desc:
          "This module introduces students to mobile app development concepts using modern frameworks and tools to build functional applications.",
        lecturer: {
          name: "Leonard Tan",
          role: "Lecturer",
        },
      },
    ],
  },
  {
    id: "financial-technology",
    name: "Financial Technology Diploma",
    modules: [
      {
        id: "fintech-core",
        code: "FT101",
        name: "Introduction to FinTech",
        desc:
          "Students will learn the fundamentals of financial technology, including digital payments, blockchain, and financial systems.",
        lecturer: {
          name: "Melissa Ong",
          role: "Lecturer",
        },
      },
    ],
  },
];

export function getCategories() {

  return diplomas.map(({ id, name }) => ({ id, name }));
}

export function getCategory(diplomaId) {
  return diplomas.find(d => d.id === diplomaId);
}

export function getSession({ catId, sessionId }) {
  return diplomas
    .find(d => d.id === catId)
    ?.modules.find(m => m.id === sessionId);
}
