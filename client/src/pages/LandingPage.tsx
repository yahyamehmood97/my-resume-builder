import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PenLine, Download, FileText, Star, Menu, X } from 'lucide-react';
import { Link } from 'wouter';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Navigation */}
      <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
<Link href="/">
  <div className="flex items-center gap-2 cursor-pointer">
    <div className="h-8 w-8 bg-gray-900 text-white flex items-center justify-center font-serif font-bold rounded">R</div>
    <span className="font-serif font-bold text-xl tracking-tight">Resume<span className="text-gray-500">Builder</span></span>
  </div>
</Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <Button 
                  variant={item.name === 'Home' ? 'secondary' : 'ghost'} 
                  className="font-medium"
                >
                  {item.name}
                </Button>
              </Link>
            ))}
            {/* "Build CV" button removed from here */}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <Button 
                    variant={item.name === 'Home' ? 'secondary' : 'ghost'} 
                    className="w-full justify-start font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
              {/* "Build CV" button removed from mobile menu too */}
            </div>
          </div>
        )}
      </header>

      {/* Rest of your code remains exactly the same */}
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Create Professional
            <span className="block text-gray-600">Resumes in Minutes</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Build beautiful, ATS-friendly resumes for free. No signup required.
          </p>
          <Link href="/builder">
            <Button size="lg" className="gap-3 h-14 px-8 text-lg">
              <PenLine size={24} />
              Build Your CV Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose Our Resume Builder?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Professional Templates</h3>
                <p className="text-muted-foreground">HR-approved designs that get you noticed by employers</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Instant PDF Export</h3>
                <p className="text-muted-foreground">Download and print your resume immediately</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">Completely Free</h3>
                <p className="text-muted-foreground">No hidden costs, no watermarks, no signup required</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-white text-gray-900 flex items-center justify-center font-serif font-bold rounded">R</div>
                <span className="font-serif font-bold text-xl tracking-tight">Resume<span className="text-gray-300">Builder</span></span>
              </div>
              <p className="text-gray-400">Creating professional resumes made simple and free.</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {navigation.map((item) => (
                  <Link key={item.name} href={item.href}>
                    <Button variant="link" className="text-gray-400 hover:text-white p-0 h-auto">
                      {item.name}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Tools</h3>
              <div className="space-y-2">
                <Link href="/builder">
                  <Button variant="link" className="text-gray-400 hover:text-white p-0 h-auto">
                    Resume Builder
                  </Button>
                </Link>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <div className="space-y-2">
                <Link href="/privacy">
                  <Button variant="link" className="text-gray-400 hover:text-white p-0 h-auto">
                    Privacy Policy
                  </Button>
                </Link>
                <Link href="/terms">
                  <Button variant="link" className="text-gray-400 hover:text-white p-0 h-auto">
                    Terms of Service
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ResumeBuilder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}