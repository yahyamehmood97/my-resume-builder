import React, { useState, useRef } from 'react';
import { ResumeForm } from '@/components/resume/ResumeForm';
import { ResumePreview } from '@/components/resume/ResumePreview';
import { initialResumeData } from '@/data/initialResume';
import { ResumeData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Printer, Eye, PenLine, Download } from 'lucide-react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Link } from 'wouter';

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const printRef = useRef<HTMLDivElement>(null);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50 print:hidden">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="h-8 w-8 bg-gray-900 text-white flex items-center justify-center font-serif font-bold rounded">R</div>
              <span className="font-serif font-bold text-xl tracking-tight">Resume<span className="text-gray-500">Builder</span></span>
            </div>
          </Link>
          
          {/* Desktop Navigation + Print Button */}
          <div className="flex items-center gap-6">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <Button variant="ghost" className="font-medium">
                    {item.name}
                  </Button>
                </Link>
              ))}
            </nav>

            {/* Mobile Tab Switcher */}
            <div className="md:hidden flex bg-muted rounded-lg p-1 mr-2">
              <button 
                onClick={() => setActiveTab('edit')}
                className={`p-2 rounded-md transition-all ${activeTab === 'edit' ? 'bg-white shadow-sm' : 'text-muted-foreground'}`}
              >
                <PenLine size={18} />
              </button>
              <button 
                onClick={() => setActiveTab('preview')}
                className={`p-2 rounded-md transition-all ${activeTab === 'preview' ? 'bg-white shadow-sm' : 'text-muted-foreground'}`}
              >
                <Eye size={18} />
              </button>
            </div>
            
            {/* Print/PDF Button */}
            <Button onClick={handlePrint} variant="default" className="gap-2">
              <Printer size={16} />
              <span className="hidden sm:inline">Print / PDF</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 h-[calc(100vh-64px)] overflow-hidden print:hidden">
        {/* Desktop View: Split Screen */}
        <div className="hidden md:block h-full">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={40} minSize={30} maxSize={60} className="bg-gray-50">
              <div className="h-full overflow-y-auto p-6 custom-scrollbar">
                <div className="max-w-2xl mx-auto">
                  <div className="mb-6">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">Editor</h2>
                    <p className="text-muted-foreground text-sm">Update your information below</p>
                  </div>
                  <ResumeForm data={resumeData} onChange={setResumeData} />
                </div>
              </div>
            </ResizablePanel>
            
            <ResizableHandle withHandle />
            
            <ResizablePanel defaultSize={60} className="bg-gray-200/50">
              <div className="h-full overflow-y-auto p-8 flex justify-center items-start custom-scrollbar">
                <ResumePreview data={resumeData} ref={printRef} />
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        {/* Mobile View: Tabs */}
        <div className="md:hidden h-full overflow-y-auto bg-gray-50">
          {activeTab === 'edit' ? (
            <div className="p-4 pb-20">
               <div className="mb-6">
                  <h2 className="text-2xl font-serif font-bold text-gray-900">Editor</h2>
                  <p className="text-muted-foreground text-sm">Update your information below</p>
                </div>
              <ResumeForm data={resumeData} onChange={setResumeData} />
            </div>
          ) : (
            <div className="p-4 min-h-full bg-gray-200/50 flex justify-center items-start">
               <div className="scale-[0.6] origin-top w-full">
                 <ResumePreview data={resumeData} ref={printRef} />
               </div>
            </div>
          )}
        </div>
      </main>
      
      {/* Print Styles Container (Hidden from UI, visible to print) */}
      <div className="hidden print:block absolute top-0 left-0 w-full h-full bg-white z-9999">
        <ResumePreview data={resumeData} />
      </div>
    </div>
  );
}