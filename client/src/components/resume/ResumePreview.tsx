import React from 'react';
import { ResumeData } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ResumePreviewProps {
  data: ResumeData;
  scale?: number;
}

export const ResumePreview = React.forwardRef<HTMLDivElement, ResumePreviewProps>(({ data, scale = 1 }, ref) => {
  return (
    <div 
      className="w-full overflow-hidden bg-white shadow-2xl print:shadow-none"
      style={{ 
        // A4 Aspect Ratio wrapper if needed, but for now just a div
        maxWidth: '210mm', 
        minHeight: '297mm',
        margin: '0 auto',
        transform: `scale(${scale})`,
        transformOrigin: 'top center'
      }}
    >
      <div ref={ref} className="w-full h-full p-[15mm] bg-white text-gray-800 print:p-0">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-[0.2em] text-gray-900 mb-3">
            {data.personalInfo.fullName}
          </h1>
          <p className="font-serif text-xl text-gray-600 italic">
            {data.personalInfo.title}
          </p>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <aside className="col-span-4 space-y-10">
            {/* Contact */}
            <section>
              <h3 className="font-serif text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 text-gray-900">
                Contact
              </h3>
              <div className="flex flex-col gap-2 text-sm font-body text-gray-700">
                {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
                {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
                {data.personalInfo.website && <span>{data.personalInfo.website}</span>}
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="font-serif text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 text-gray-900">
                Education
              </h3>
              <div className="space-y-6">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <p className="font-bold text-sm font-body text-gray-800">{edu.degree}</p>
                    <p className="text-sm font-body italic text-gray-600">{edu.school}</p>
                    <p className="text-xs font-body text-gray-500 uppercase tracking-wider mt-1">
                      {edu.startDate} - {edu.endDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section>
              <h3 className="font-serif text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 text-gray-900">
                Skills
              </h3>
              <ul className="space-y-2">
                {data.skills.map((skill, index) => (
                  <li key={index} className="text-sm font-body text-gray-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          </aside>

          {/* Main Content */}
          <main className="col-span-8 space-y-10">
            {/* Summary */}
            <section>
              <h3 className="font-serif text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 text-gray-900">
                Summary
              </h3>
              <p className="text-sm font-body leading-relaxed text-gray-700 text-justify">
                {data.summary}
              </p>
            </section>

            {/* Professional Experience */}
            <section>
              <h3 className="font-serif text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 text-gray-900">
                Professional Experience
              </h3>
              <div className="space-y-8">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-gray-800 font-body">{exp.position}</h4>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-body">
                        {exp.startDate} - {exp.endDate}
                      </span>
                    </div>
                    <div className="mb-2 text-sm italic text-gray-600 font-body">
                      {exp.company}
                    </div>
                    <p className="text-sm leading-relaxed text-gray-700 font-body whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';
