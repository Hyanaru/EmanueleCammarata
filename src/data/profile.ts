export const profile = {
  name: "Emanuele Cammarata",
  role: {
    it: "Software engineer e cloud architect",
    en: "Software engineer and cloud architect",
  },
  email: "emanuele.cammarata01@gmail.com",
  linkedin: "https://www.linkedin.com/in/emanuele-cammarata-620442107/",
  portrait: "images/portrait.png",
  cv: {
    it: "documents/cv-it.pdf",
    en: "documents/cv-en.pdf",
  },
  bio: {
    it: "Progetto software e architetture cloud. Mi interessano gli incarichi in cui un cambiamento è concreto: un prodotto usabile, un confine chiaro sui dati e un piano che si possa costruire.",
    en: "I design software and cloud architectures. I look for work where a change is concrete: a product people can use, a clear boundary around data, and a plan that can actually be built.",
  },
  certifications: [
    {
      id: "aws-saa",
      title: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services Training and Certification",
      image: "images/certifications/aws.png",
      href: "https://www.credly.com/badges/55b1fa28-6968-4dcf-81c5-3398fe57f61c/public_url",
    },
    {
      id: "microservices-architect",
      title: "Microservices Architect",
      issuer: "Arcitura Education",
      image: "images/certifications/microservices-architect.png",
      href: "documents/certifications/microservices-architect.pdf",
    },
    {
      id: "microservices-professional",
      title: "Microservices Professional",
      issuer: "Arcitura Education",
      image: "images/certifications/microservices-professional.png",
      href: "documents/certifications/microservices-professional.pdf",
    },
    {
      id: "machine-learning",
      title: "Machine Learning Specialist",
      issuer: "Arcitura Education",
      image: "images/certifications/machine-learning.png",
      href: "documents/certifications/machine-learning.pdf",
    },
    {
      id: "artificial-intelligence",
      title: "Artificial Intelligence Specialist",
      issuer: "Arcitura Education",
      image: "images/certifications/artificial-intelligence.pdf",
      href: "documents/certifications/artificial-intelligence.pdf",
    },
  ],
} as const;
