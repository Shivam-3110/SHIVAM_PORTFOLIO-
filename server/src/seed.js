import { Profile, Education } from './models.js';

export async function seedPortfolio() {
  const profile = await Profile.findOne({ key: 'main' });
  if (!profile) {
    await Profile.create({
      key: 'main',
      name: 'Shivam Tripathi',
      typingTitles: ['AI Engineer', 'Fullstack developer','Backend developer'],
      introOne: 'Turning ideas into intelligent experiences through code, creativity, and Generative AI.',
      introTwo: '☕ coffee into code,ideas into projects, and dreams into digital reality ✨',
      location: 'Gorakhpur, Uttar Pradesh',
      status: 'Available Now',
      socials: { github: '', linkedin: '', instagram: '' },
      aboutSummary: 'My goal is to build a career at the intersection of AI engineering and software development, creating meaningful products that solve real-world problems and make technology more accessible, useful, and impactful.',
      skills: ['MERN', 'RAG', 'LLM', 'Docker', 'GenAI', 'Agentic AI'],
      email: 'mrshivam00022@gmail.com'
    });
  }

  if (await Education.countDocuments() === 0) {
    await Education.create([
      {
        degree: 'B.Tech CSE',
        institution: 'Buddha Institute of Technology, Gorakhpur',
        years: '2023-2027',
        notes: ''
      },
      {
        degree: 'Internship',
        institution: 'CodeWebX-Backend Developer',
        years: 'March-May 2025',
        notes: ''
      },
      {
        degree: 'Internship',
        institution: 'Bargo Pvt.Ltd.- Data & Machine Learning',
        years: 'June-July 2026',
        notes: ''
      }
    ]);
  }
}
