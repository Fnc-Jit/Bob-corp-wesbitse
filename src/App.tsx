import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { Methodology } from './pages/Methodology';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Pricing } from './pages/Pricing';
import { Dialog } from './components/ui/Dialog';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Textarea } from './components/ui/Textarea';
import { Select } from './components/ui/Select';
import { DomainScopeFields } from './components/ui/DomainScopeFields';
import { CheckIcon } from './components/ui/Icons';
import { SERVICES_DATA } from './data/mockData';
import { PageRoute, ServiceItem } from './types';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES_DATA[0]);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [modalServiceInterest, setModalServiceInterest] = useState('Complete Vulnerability Analysis');
  const [modalSuccess, setModalSuccess] = useState(false);

  // Modal form states
  const [modalName, setModalName] = useState('');
  const [modalEmail, setModalEmail] = useState('');
  const [modalCompany, setModalCompany] = useState('');
  const [modalBaseDomain, setModalBaseDomain] = useState('');
  const [modalSubdomains, setModalSubdomains] = useState('0');
  const [modalNotes, setModalNotes] = useState('');
  const [modalError, setModalError] = useState('');

  // Handle URL hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'services') setCurrentPage('services');
      else if (hash === 'methodology') setCurrentPage('methodology');
      else if (hash === 'pricing') setCurrentPage('pricing');
      else if (hash === 'about') setCurrentPage('about');
      else if (hash === 'contact') setCurrentPage('contact');
      else if (hash.startsWith('service/')) {
        const serviceId = hash.replace('service/', '');
        const matched = SERVICES_DATA.find((s) => s.id === serviceId);
        if (matched) {
          setSelectedService(matched);
          setCurrentPage('service-detail');
        }
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageRoute, targetId?: string) => {
    setCurrentPage(page);
    if (page === 'home') {
      window.location.hash = targetId ? `#${targetId}` : '';
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.hash = `#${page}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedService(service);
    setCurrentPage('service-detail');
    window.location.hash = `#service/${service.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBookPentestModal = (serviceName?: string) => {
    if (serviceName) setModalServiceInterest(serviceName);
    setModalSuccess(false);
    setModalError('');
    setIsBookModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalName.trim() || !modalEmail.trim() || !modalCompany.trim()) {
      setModalError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(modalEmail)) {
      setModalError('Please enter a valid work email.');
      return;
    }
    setModalError('');
    setModalSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1220]">
      {/* Sticky Main Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenBookPentest={() => openBookPentestModal()}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <Home
            onSelectService={handleSelectService}
            onBookPentest={() => openBookPentestModal()}
            onNavigateContact={() => navigateTo('contact')}
            onNavigateServices={() => navigateTo('services')}
            onNavigateMethodology={() => navigateTo('methodology')}
          />
        )}

        {currentPage === 'services' && (
          <Services
            onSelectService={handleSelectService}
            onBookPentest={() => openBookPentestModal()}
          />
        )}

        {currentPage === 'service-detail' && (
          <ServiceDetail
            service={selectedService}
            onBack={() => navigateTo('services')}
            onBookPentest={openBookPentestModal}
          />
        )}

        {currentPage === 'methodology' && (
          <Methodology
            onBookPentest={() => openBookPentestModal('Complete Vulnerability Analysis')}
            onNavigatePricing={() => navigateTo('pricing')}
          />
        )}

        {currentPage === 'about' && (
          <About
            onBookPentest={() => openBookPentestModal()}
            onContactSales={() => navigateTo('contact')}
          />
        )}

        {currentPage === 'contact' && (
          <Contact
            initialServiceInterest={modalServiceInterest}
            onNavigateHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'pricing' && (
          <Pricing
            onBookPentest={openBookPentestModal}
            onContactSales={() => navigateTo('contact')}
            onNavigateMethodology={() => navigateTo('methodology')}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Accessible "Book a Pentest" Modal Dialog */}
      <Dialog
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        title="Schedule a Penetration Test"
        description="Connect directly with Kasaat in Bengaluru. Share your domain scope to confirm pricing and schedule under mutual NDA."
      >
        {modalSuccess ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-emerald-600 flex items-center justify-center mx-auto">
              <CheckIcon size={24} />
            </div>
            <h4 className="text-lg font-bold text-[#0B1220]">
              Scoping Request Received
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed max-w-sm mx-auto">
              Thank you, <span className="font-semibold text-[#0B1220]">{modalName}</span>. We will review your scope and reply within one business day with next steps and a calendar link.
            </p>
            <div className="pt-4">
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsBookModalOpen(false)}
                className="w-full"
              >
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleModalSubmit} className="space-y-4">
            {modalError && (
              <div className="p-2.5 rounded bg-red-50 border border-red-200 text-xs text-red-600">
                {modalError}
              </div>
            )}

            <Input
              label="Your Name"
              placeholder="e.g. Priya Nair"
              required
              value={modalName}
              onChange={(e) => setModalName(e.target.value)}
            />

            <Input
              label="Work Email"
              type="email"
              placeholder="e.g. priya@yourcompany.com"
              required
              value={modalEmail}
              onChange={(e) => setModalEmail(e.target.value)}
            />

            <Input
              label="Company Name"
              placeholder="e.g. Your Company Pvt. Ltd."
              required
              value={modalCompany}
              onChange={(e) => setModalCompany(e.target.value)}
            />

            <Select
              label="Primary Service Required"
              options={[
                { label: 'Complete Vulnerability Analysis', value: 'Complete Vulnerability Analysis' },
                { label: 'Web Application Pentest', value: 'Web Application Pentesting' },
                { label: 'API Security Testing', value: 'API Security Testing' },
                { label: 'Cloud Infrastructure & IAM Review', value: 'Cloud Infrastructure Review' },
                { label: 'Network Penetration Testing', value: 'Network Pentesting' },
                { label: 'Continuous Attack Surface Management', value: 'Continuous Vulnerability Assessment' },
                { label: 'Adversary Simulation / Red Teaming', value: 'Red Teaming' },
              ]}
              value={modalServiceInterest}
              onChange={(e) => setModalServiceInterest(e.target.value)}
            />

            <DomainScopeFields
              baseDomain={modalBaseDomain}
              onBaseDomainChange={setModalBaseDomain}
              additionalSubdomains={modalSubdomains}
              onAdditionalSubdomainsChange={setModalSubdomains}
              compact
            />

            <Textarea
              label="Target Scope Notes (Optional)"
              rows={2}
              placeholder="Staging URLs, user roles, or target audit window..."
              value={modalNotes}
              onChange={(e) => setModalNotes(e.target.value)}
            />

            <div className="pt-2">
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Request Confidential Scoping Call →
              </Button>
            </div>

            <div className="text-center text-[10px] text-[#64748B]">
              Mutual NDA before testing starts · Strictly confidential
            </div>
          </form>
        )}
      </Dialog>
    </div>
  );
};
