import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceProfile from './components/ServiceProfile';
import PortfolioGallery from './components/PortfolioGallery';
import PricingPackages from './components/PricingPackages';
import OrderForm from './components/OrderForm';
import QuickAccessQR from './components/QuickAccessQR';
import TestimonialsSection from './components/TestimonialsSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { ADDONS, PACKAGES } from './data/servicesData';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState('company-profile');
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const selectedPackage = useMemo(
    () => PACKAGES.find((pkg) => pkg.id === selectedPackageId) || PACKAGES[1],
    [selectedPackageId]
  );

  const totalPrice = useMemo(() => {
    const addonsTotal = selectedAddonIds.reduce((sum, addonId) => {
      const found = ADDONS.find((a) => a.id === addonId);
      return sum + (found ? found.price : 0);
    }, 0);
    return selectedPackage.price + addonsTotal;
  }, [selectedPackage, selectedAddonIds]);

  const handleToggleAddon = (addonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleSelectSimilarPackage = (packageName) => {
    const match = PACKAGES.find((p) => p.name === packageName);
    if (match) {
      setSelectedPackageId(match.id);
    }
    const orderEl = document.getElementById('pemesanan');
    if (orderEl) {
      orderEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        selectedPackage={selectedPackage}
        selectedAddonsCount={selectedAddonIds.length}
        onOpenQRModal={() => setQrModalOpen(true)}
      />

      <main>
        <Hero />
        <ServiceProfile />
        <PortfolioGallery onSelectSimilarPackage={handleSelectSimilarPackage} />
        <PricingPackages
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
          totalPrice={totalPrice}
        />
        <OrderForm
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          selectedAddonIds={selectedAddonIds}
          onToggleAddon={handleToggleAddon}
          totalPrice={totalPrice}
        />
        <QuickAccessQR modalOpen={qrModalOpen} onCloseModal={() => setQrModalOpen(false)} />
        <TestimonialsSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
