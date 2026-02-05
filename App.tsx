
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { AppView, UserProfile } from './types';
import { LoginView } from './views/Login';
import { BindingView } from './views/Binding';
import { DashboardView } from './views/Dashboard';
import { ServicesView } from './views/Services';
import { MyCasesView } from './views/MyCases';
import { PaymentView } from './views/Payment';
import { GeminiAssistant } from './components/GeminiAssistant';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('login');
  const [user, setUser] = useState<UserProfile | null>(null);

  const handleLogin = () => {
    setView('binding');
  };

  const handleBindingComplete = () => {
    setUser({
      name: 'Ion Ionescu',
      id: 'ID-123456789',
      hasCard: true,
      balance: '150.00'
    });
    setView('dashboard');
  };

  const renderView = () => {
    switch (view) {
      case 'login':
        return <LoginView onLogin={handleLogin} />;
      case 'binding':
        return <BindingView onComplete={handleBindingComplete} />;
      case 'dashboard':
        return <DashboardView onSelectService={() => setView('services')} />;
      case 'services':
        return <ServicesView onStartService={() => setView('payment')} />;
      case 'my-cases':
        return <MyCasesView />;
      case 'payment':
        return <PaymentView onCancel={() => setView('services')} onComplete={() => setView('my-cases')} />;
      default:
        return <DashboardView onSelectService={() => setView('services')} />;
    }
  };

  const showNav = view !== 'login' && view !== 'binding';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-20">
      {view !== 'login' && <Header />}
      
      <main className="flex-1 container mx-auto max-w-lg">
        {renderView()}
      </main>

      {showNav && (
        <>
          <GeminiAssistant />
          <BottomNav activeView={view} onNavigate={setView} />
        </>
      )}
    </div>
  );
};

export default App;
