import { ResumeData } from "@/lib/types";
import { v4 as uuidv4 } from 'uuid';

export const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: "Heather Love",
    title: "Professional Title",
    email: "email@email.com",
    phone: "555.555.5555",
    location: "Indianapolis, IN",
    website: "www.linkedin.com",
  },
  summary: "This should be a concise paragraph (2-3 sentences) that highlights your most relevant qualifications and accomplishments. This is your opportunity to grab the employer's attention and make a solid first impression. Tailor this section to the job by highlighting the skills and experiences that align with the specific job you're applying for; use keywords from the job posting.",
  education: [
    {
      id: "1",
      school: "College or University",
      degree: "Degree Level",
      startDate: "Month Year",
      endDate: "Month Year",
    },
    {
      id: "2",
      school: "College or University",
      degree: "Degree Level",
      startDate: "Month Year",
      endDate: "Month Year",
    }
  ],
  experience: [
    {
      id: "1",
      company: "Company, Location",
      position: "Position Title Here",
      startDate: "Month Year",
      endDate: "Month Year",
      description: "Briefly explain job duties here. List your work experience in reverse chronological order. Use action verbs to describe your achievements. Quantify your accomplishments with specific numbers and results whenever possible.",
    },
    {
      id: "2",
      company: "Company, Location",
      position: "Position Title Here",
      startDate: "Month Year",
      endDate: "Month Year",
      description: "Briefly explain job duties here. List your work experience in reverse chronological order. Use action verbs to describe your achievements. Quantify your accomplishments with specific numbers and results whenever possible.",
    }
  ],
  skills: [
    "Networking",
    "Creativity",
    "Critical Thinking",
    "Conflict Resolution",
    "Teamwork",
    "Communication"
  ]
};
