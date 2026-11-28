/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SEO } from './components/SEO';
import { HomeView } from './components/HomeView';
import { AllToolsView } from './components/AllToolsView';
import { ToolWorkspace } from './components/ToolWorkspace';
import { AiWorkspace } from './components/AiWorkspace';
import { ImageStudioView } from './components/ImageStudioView';
import { GameView } from './components/GameView';
import { PricingModal } from './components/PricingModal';
import { BlogView } from './components/BlogView';
import { LegalView } from './components/LegalView';
import { ContactView } from './components/ContactView';
import { AuthModal } from './components/AuthModal';
import { DashboardModal } from './components/DashboardModal';
import { UserProfile, PdfTool, ConversionRecord } from './types';
import { auth, onAuthStateChanged, signOut } from './firebase';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedTool, setSelectedTool] = useState<PdfTool | null>(null);
  const [legalPage, setLegalPage] = useState<string>('privacy');
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [dashboardModalOpen, setDashboardModalOpen] = useState(false);

  const [conversionHistory, setConversionHistory] = useState<ConversionRecord[]>(() => {
    try {
      const saved = localStorage.getItem('pdf_bloom_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          emailVerified: firebaseUser.emailVerified
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('pdf_bloom_history', JSON.stringify(conversionHistory));
    } catch (e) {
      console.warn('Failed to save history:', e);
    }
  }, [conversionHistory]);

  const handleRecordConversion = (toolName: string, fileName: string, fileSize: number, downloadUrl: string) => {
    const newRecord: ConversionRecord = {
      id: Date.now().toString(),
      userId: user?.uid,
      toolName,
      fileName,
      fileSize,
      timestamp: Date.now(),
      status: 'success',
      downloadUrl
    };
    setConversionHistory(prev => [newRecord, ...prev]);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleOpenAuth = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleOpenLegal = (page: string) => {
    setLegalPage(page);
    setActiveTab('legal');
  };

  const handleSelectTool = (tool: PdfTool) => {
    setSelectedTool(tool);
    setActiveTab('tool-detail');
  };

  // Determine current SEO metadata based on activeTab
  const getSeoProps = () => {
    if (activeTab === 'home') {
      return {
        title: 'PDF BLOOM – Free Online PDF Tools & PDF Converter',
        description: 'Explore PDF BLOOM (PDFBLOOM), your online workspace for free PDF tools. Convert PDF files, merge PDF documents, and compress PDF online effortlessly.',
        path: '/'
      };
    }
    if (activeTab === 'tools') {
      return {
        title: 'Free Online PDF Tools – Convert, Merge & Compress | PDF BLOOM',
        description: 'Access 40+ free online PDF tools on PDFBLOOM. Convert PDF to Word, merge PDF files, compress PDF online, and edit documents instantly.',
        path: '/tools'
      };
    }
    if (activeTab === 'tool-detail' && selectedTool) {
      return {
        title: `${selectedTool.name} Online – Free PDF Tool | PDF BLOOM`,
        description: selectedTool.description || `Use PDF Bloom's free online ${selectedTool.name} tool. Fast, secure, and no installation required.`,
        path: `/tools/${selectedTool.id}`
      };
    }
    if (activeTab === 'ai-tools') {
      return {
        title: 'AI PDF Tools & Document Assistant | PDF BLOOM',
        description: 'Chat with PDF, summarize documents, generate quizzes, and extract key insights using advanced Gemini AI on PDFBLOOM.',
        path: '/ai-tools'
      };
    }
    if (activeTab === 'image-studio') {
      return {
        title: 'AI Image Studio & Asset Generator | PDF BLOOM',
        description: 'Create and edit professional document illustrations, icons, and hero graphics using AI text prompts on PDF BLOOM.',
        path: '/image-studio'
      };
    }
    if (activeTab === 'game') {
      return {
        title: 'PDF Document Match Challenge Game | PDF BLOOM',
        description: 'Enjoy a fun interactive PDF document memory and matching game on PDF BLOOM during your document productivity break.',
        path: '/game'
      };
    }
    if (activeTab === 'pricing') {
      return {
        title: '100% Free PDF Tools & Pricing | PDF BLOOM',
        description: 'Enjoy unlimited access to all PDF tools and AI features 100% free, forever on PDF BLOOM.',
        path: '/pricing'
      };
    }
    if (activeTab === 'blog') {
      return {
        title: 'PDF Tutorials, Tips & SEO Guides | PDF BLOOM Blog',
        description: 'Read expert guides on how to convert PDF to Word online for free, compress PDF files, and master document productivity.',
        path: '/blog'
      };
    }
    if (activeTab === 'about') {
      return {
        title: 'About PDF BLOOM – Online PDF Tools Platform',
        description: 'Learn about PDF BLOOM (PDFBLOOM), the all-in-one secure workspace for document conversion, editing, and AI intelligence.',
        path: '/about'
      };
    }
    if (activeTab === 'contact') {
      return {
        title: 'Contact PDF BLOOM – Support & Inquiries',
        description: 'Contact PDF BLOOM support team for help, feedback, or inquiries at janarohan820@gmail.com.',
        path: '/contact'
      };
    }
    return {
      title: 'PDF BLOOM – Free Online PDF Tools & PDF Converter',
      description: 'Every PDF Tool. One Powerful Workspace.',
      path: '/'
    };
  };

  const seo = getSeoProps();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#172033]">
      <SEO title={seo.title} description={seo.description} path={seo.path} />
      
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenAuth={handleOpenAuth}
        onOpenDashboard={() => setDashboardModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            setActiveTab={setActiveTab}
            onSelectTool={handleSelectTool}
          />
        )}

        {activeTab === 'tools' && (
          <AllToolsView
            onSelectTool={handleSelectTool}
          />
        )}

        {activeTab === 'tool-detail' && selectedTool && (
          <ToolWorkspace
            tool={selectedTool}
            onBack={() => setActiveTab('tools')}
            onRecordConversion={handleRecordConversion}
          />
        )}

        {activeTab === 'ai-tools' && (
          <AiWorkspace />
        )}

        {activeTab === 'image-studio' && (
          <ImageStudioView />
        )}

        {activeTab === 'game' && (
          <GameView />
        )}

        {activeTab === 'pricing' && (
          <PricingModal
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activeTab === 'blog' && (
          <BlogView setActiveTab={setActiveTab} />
        )}

        {activeTab === 'about' && (
          <LegalView page="about" />
        )}

        {activeTab === 'contact' && (
          <ContactView />
        )}

        {activeTab === 'legal' && (
          <LegalView page={legalPage} />
        )}
      </main>

      <Footer
        setActiveTab={setActiveTab}
        onOpenLegal={handleOpenLegal}
      />

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => setAuthModalOpen(false)}
      />

      <DashboardModal
        isOpen={dashboardModalOpen}
        onClose={() => setDashboardModalOpen(false)}
        user={user}
        history={conversionHistory}
        onLogout={handleLogout}
        onClearHistory={() => setConversionHistory([])}
      />
    </div>
  );
}
