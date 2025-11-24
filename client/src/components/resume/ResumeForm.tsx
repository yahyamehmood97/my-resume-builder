import React from 'react';
import { ResumeData } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export function ResumeForm({ data, onChange }: ResumeFormProps) {
  const handleChange = (section: keyof ResumeData, field: string, value: any) => {
    onChange({
      ...data,
      [section]: {
        ...(data[section] as any),
        [field]: value,
      },
    });
  };

  const handleArrayChange = (section: 'education' | 'experience', index: number, field: string, value: string) => {
    const newArray = [...data[section]];
    (newArray[index] as any)[field] = value;
    onChange({
      ...data,
      [section]: newArray,
    });
  };

  const addArrayItem = (section: 'education' | 'experience') => {
    const newItem = section === 'education' 
      ? { id: uuidv4(), school: '', degree: '', startDate: '', endDate: '' }
      : { id: uuidv4(), company: '', position: '', startDate: '', endDate: '', description: '' };
    
    onChange({
      ...data,
      [section]: [...data[section], newItem] as any,
    });
  };

  const removeArrayItem = (section: 'education' | 'experience', index: number) => {
    const newArray = [...data[section]];
    newArray.splice(index, 1);
    onChange({
      ...data,
      [section]: newArray,
    });
  };

  const handleSkillChange = (index: number, value: string) => {
    const newSkills = [...data.skills];
    newSkills[index] = value;
    onChange({ ...data, skills: newSkills });
  };

  const addSkill = () => {
    onChange({ ...data, skills: [...data.skills, ''] });
  };

  const removeSkill = (index: number) => {
    const newSkills = [...data.skills];
    newSkills.splice(index, 1);
    onChange({ ...data, skills: newSkills });
  };

  return (
    <div className="space-y-6 pb-20">
      <Accordion type="single" collapsible className="w-full" defaultValue="personal">
        <AccordionItem value="personal">
          <AccordionTrigger className="text-lg font-serif">Personal Information</AccordionTrigger>
          <AccordionContent className="space-y-4 p-1">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input 
                  value={data.personalInfo.fullName} 
                  onChange={(e) => handleChange('personalInfo', 'fullName', e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label>Professional Title</Label>
                <Input 
                  value={data.personalInfo.title} 
                  onChange={(e) => handleChange('personalInfo', 'title', e.target.value)} 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input 
                    value={data.personalInfo.email} 
                    onChange={(e) => handleChange('personalInfo', 'email', e.target.value)} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input 
                    value={data.personalInfo.phone} 
                    onChange={(e) => handleChange('personalInfo', 'phone', e.target.value)} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input 
                  value={data.personalInfo.location} 
                  onChange={(e) => handleChange('personalInfo', 'location', e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label>Website / LinkedIn</Label>
                <Input 
                  value={data.personalInfo.website} 
                  onChange={(e) => handleChange('personalInfo', 'website', e.target.value)} 
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="summary">
          <AccordionTrigger className="text-lg font-serif">Professional Summary</AccordionTrigger>
          <AccordionContent className="p-1">
            <Textarea 
              className="min-h-[150px]"
              value={data.summary}
              onChange={(e) => onChange({ ...data, summary: e.target.value })}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="experience">
          <AccordionTrigger className="text-lg font-serif">Professional Experience</AccordionTrigger>
          <AccordionContent className="space-y-6 p-1">
            {data.experience.map((exp, index) => (
              <Card key={exp.id} className="bg-muted/30">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium">Position {index + 1}</h4>
                    <Button variant="ghost" size="icon" onClick={() => removeArrayItem('experience', index)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label>Job Title</Label>
                    <Input 
                      value={exp.position} 
                      onChange={(e) => handleArrayChange('experience', index, 'position', e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input 
                      value={exp.company} 
                      onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)} 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input 
                        value={exp.startDate} 
                        onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)} 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input 
                        value={exp.endDate} 
                        onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)} 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea 
                      value={exp.description} 
                      onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)} 
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button onClick={() => addArrayItem('experience')} className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" /> Add Experience
            </Button>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="education">
          <AccordionTrigger className="text-lg font-serif">Education</AccordionTrigger>
          <AccordionContent className="space-y-6 p-1">
            {data.education.map((edu, index) => (
              <Card key={edu.id} className="bg-muted/30">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium">School {index + 1}</h4>
                    <Button variant="ghost" size="icon" onClick={() => removeArrayItem('education', index)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label>Degree</Label>
                    <Input 
                      value={edu.degree} 
                      onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>School / University</Label>
                    <Input 
                      value={edu.school} 
                      onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)} 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input 
                        value={edu.startDate} 
                        onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)} 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input 
                        value={edu.endDate} 
                        onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)} 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button onClick={() => addArrayItem('education')} className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" /> Add Education
            </Button>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="skills">
          <AccordionTrigger className="text-lg font-serif">Skills</AccordionTrigger>
          <AccordionContent className="space-y-4 p-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.skills.map((skill, index) => (
                <div key={index} className="flex gap-2">
                  <Input 
                    value={skill} 
                    onChange={(e) => handleSkillChange(index, e.target.value)} 
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeSkill(index)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
            <Button onClick={addSkill} className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" /> Add Skill
            </Button>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
