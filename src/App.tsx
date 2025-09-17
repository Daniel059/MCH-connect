import { useState } from 'react';
import { Home, Calendar, Baby, BookOpen, Users, User, MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { BottomNavigation } from './components/BottomNavigation';
import { SideNavigation } from './components/SideNavigation';
import { TabletHeader } from './components/TabletHeader';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { Appointments } from './components/Appointments';
import { ChildDevelopment } from './components/ChildDevelopment';
import { Resources } from './components/Resources';
import { Support } from './components/Support';
import { Profile } from './components/Profile';
import { HealthChat } from './components/HealthChat';
import { AuthProvider, useAuth } from './components/auth/AuthProvider';
import { Login } from './components/auth/Login';
import { Signup } from './components/auth/Signup';
import { useDevice } from './components/ui/use-device';

const navigationItems = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'child', label: 'Child Development', icon: Baby },
  { id: 'resources', label: 'Health Resources', icon: BookOpen },
  { id: 'chat', label: 'Health Chat', icon: MessageCircle },
  { id: 'support', label: 'Community Support', icon: Users },
  { id: 'profile', label: 'My Profile', icon: User },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const deviceType = useDevice();
  const { isAuthenticated, login, signup, isLoading, error } = useAuth();

  // Authentication handlers
  const handleLogin = async (phone: string, password: string) => {
    await login(phone, password);
  };

  const handleSignup = async (data: {
    parentName: string;
    childName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
  }) => {
    await signup(data);
  };

  // Show authentication screens if not authenticated
  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <Login
          onLogin={handleLogin}
          onSwitchToSignup={() => setAuthView('signup')}
          error={error}
          isLoading={isLoading}
        />
      );
    } else {
      return (
        <Signup
          onSignup={handleSignup}
          onSwitchToLogin={() => setAuthView('login')}
          error={error}
          isLoading={isLoading}
        />
      );
    }
  }

  const getPageTitle = () => {
    const titles = {
      home: 'Dashboard',
      appointments: 'Appointments',
      child: 'Child Development',
      resources: 'Health Resources',
      chat: 'Health Chat',
      support: 'Community Support',
      profile: 'My Profile'
    };
    return titles[activeTab as keyof typeof titles] || 'MCH Connect';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard />;
      case 'appointments':
        return <Appointments />;
      case 'child':
        return <ChildDevelopment />;
      case 'resources':
        return <Resources />;
      case 'chat':
        return <HealthChat />;
      case 'support':
        return <Support />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  // Desktop Layout (1024px and above)
  if (deviceType === 'desktop') {
    return (
      <div className="min-h-screen bg-background flex">
        <SideNavigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
        
        <div className="flex-1 flex flex-col min-w-0">
          <Header title={getPageTitle()} />
          
          <main className="flex-1 overflow-y-auto">
            {renderContent()}
          </main>
          
          <Footer />
        </div>
      </div>
    );
  }

  // Tablet Layout (768px - 1023px)
  if (deviceType === 'tablet') {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TabletHeader 
          title={getPageTitle()}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          navigationItems={navigationItems}
        />
        
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
        
        <Footer />
      </div>
    );
  }

  // Mobile Layout (below 768px)
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header title={getPageTitle()} />
      
      <main className="flex-1 overflow-y-auto pb-16">
        {renderContent()}
      </main>
      
      <Footer />
      
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}