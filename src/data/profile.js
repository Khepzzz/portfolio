export function calculateAge(birthDateString) {
  const birth = new Date(birthDateString);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

export const profile = {
  brand: 'david.dev',
  fullName: 'Muhammad David Kurniawan',
  shortName: 'David Kurniawan',
  role: 'Web & Automation Developer',
  secondaryRole: 'AI & Systems Builder',
  typedRoles: [
    'Web & Automation Developer',
    'Laravel & JavaScript Engineer',
    'Python AI & Discord Bot Builder',
    'Media & Roblox Pipeline Creator',
  ],
  status: 'Open for Work & Collaboration',
  avatar: 'aset/profil-cutout.webp',
  heroTechTag: 'Web • Automation • AI',
  birthDate: '2002-10-15',
  birthDisplay: 'Jepara, October 15, 2002',
  location: 'Jepara, Central Java, Indonesia',
  bio: "I build practical web applications, field operations tools, and automation pipelines. Alongside developing Laravel and JavaScript web systems, I design internal PWA solutions for real-world field data management, multi-platform media transcoders, Roblox creator workflows, and multimodal AI Discord bots.",
  highlights: [
    { label: 'Web & PWA', value: 'Laravel • JS • Apps Script' },
    { label: 'Automation', value: 'Node.js • FFmpeg • Roblox' },
    { label: 'AI & Bots', value: 'Python • Multi-LLM • RAG' },
  ],
  contacts: {
    email: 'davidkurniawan653@gmail.com',
    gmailCompose: 'https://mail.google.com/mail/?view=cm&to=davidkurniawan653@gmail.com',
    whatsappNumber: '+62 821-3160-2394',
    whatsappUrl: 'https://wa.me/6282131602394',
    linkedinUrl: 'https://linkedin.com/in/mdavidkurniawan/',
    linkedinHandle: 'in/mdavidkurniawan',
    githubUrl: 'https://github.com/Khepzzz',
    githubHandle: '@Khepzzz',
  },
};
