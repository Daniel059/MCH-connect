import { Home, Calendar, Baby, BookOpen, Users, Phone, Settings, HelpCircle, User, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { MCHLogo } from './MCHLogo';

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'appointments', label: 'Appointments', icon: Calendar, badge: '2' },
  { id: 'child', label: 'Child Development', icon: Baby },
  { id: 'resources', label: 'Health Resources', icon: BookOpen },
  { id: 'chat', label: 'Health Chat', icon: MessageCircle, badge: 'AI' },
  { id: 'support', label: 'Community Support', icon: Users, badge: '5' },
  { id: 'profile', label: 'My Profile', icon: User },
];

const secondaryItems = [
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help & Support', icon: HelpCircle },
];

interface SideNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function SideNavigation({ activeTab, onTabChange }: SideNavigationProps) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-72 relative overflow-hidden">
      {/* Neon Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        {/* Animated background particles */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-16 w-0.5 h-0.5 bg-blue-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="absolute top-60 right-8 w-0.5 h-0.5 bg-cyan-300 rounded-full animate-ping"></div>
          <div className="absolute bottom-60 right-24 w-1 h-1 bg-blue-300 rounded-full animate-pulse"></div>
        </div>
        
        {/* Neon border glow */}
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Logo/Brand */}
        <div className="p-8 border-b border-cyan-400/30 bg-black/20 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
              <MCHLogo size="lg" className="neon-glow" />
              <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl -z-10"></div>
            </div>
            <div>
              <h1 className="font-bold text-xl text-white neon-text-glow text-shadow-sm">
                MCH Connect
              </h1>
              <p className="text-sm text-cyan-300 font-medium">
                Maternal & Child Health
              </p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-6 border-b border-cyan-400/30 bg-black/10 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-12 w-12 ring-2 ring-cyan-400 ring-offset-2 ring-offset-transparent">
                <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold text-lg">
                  MK
                </AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-md -z-10"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-lg text-white">Mary Kinyua</p>
              <p className="text-sm text-cyan-200 font-medium">28 weeks pregnant</p>
              <div className="mt-1">
                <Badge 
                  variant="secondary" 
                  className="text-xs bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-pink-300 border border-pink-400/50 font-medium"
                >
                  Due: March 15, 2025
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 bg-black/5 backdrop-blur-sm">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <div key={item.id} className="relative">
                  <Button
                    variant="ghost"
                    className={`w-full justify-start gap-4 h-14 text-base transition-all duration-300 group relative overflow-hidden ${
                      isActive 
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white border border-cyan-400/50 shadow-lg' 
                        : 'text-gray-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-cyan-400/30'
                    }`}
                    onClick={() => onTabChange(item.id)}
                  >
                    {/* Active state neon effect */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-lg blur-sm"></div>
                    )}
                    
                    <Icon 
                      size={22} 
                      className={`relative z-10 ${
                        isActive 
                          ? 'text-cyan-300 drop-shadow-sm' 
                          : 'group-hover:text-cyan-300'
                      }`} 
                    />
                    <span className={`flex-1 text-left relative z-10 font-semibold ${
                      isActive ? 'text-white' : ''
                    }`}>
                      {item.label}
                    </span>
                    {item.badge && (
                      <Badge 
                        variant={isActive ? "default" : "outline"} 
                        className={`ml-auto text-xs relative z-10 font-bold ${
                          isActive 
                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white border-0 shadow-lg' 
                            : item.badge === 'AI'
                            ? 'bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-emerald-400/50 text-emerald-300'
                            : 'bg-transparent border-cyan-400/50 text-cyan-300'
                        }`}
                      >
                        {item.badge}
                      </Badge>
                    )}
                    
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg"></div>
                  </Button>
                  
                  {/* Active state side indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-400 rounded-r-full shadow-lg"></div>
                  )}
                </div>
              );
            })}
          </div>

          <Separator className="my-6 bg-cyan-400/30" />

          {/* Emergency Section */}
          <div className="space-y-1 mb-6">
            <div className="relative">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-4 h-14 text-base shadow-lg bg-gradient-to-r from-red-500/20 to-pink-500/20 border-red-400/50 text-white hover:from-red-500/30 hover:to-pink-500/30 hover:border-red-400/70 transition-all duration-300 group font-bold"
              >
                <Phone size={22} className="text-red-300 group-hover:text-red-200" />
                <span className="flex-1 text-left">Emergency Call</span>
                
                {/* Pulsing emergency indicator */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full"></div>
              </Button>
              
              {/* Emergency glow effect */}
              <div className="absolute inset-0 bg-red-500/20 rounded-lg blur-xl -z-10 animate-pulse"></div>
            </div>
          </div>

          <Separator className="my-6 bg-cyan-400/30" />

          {/* Secondary Navigation */}
          <div className="space-y-2">
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className="w-full justify-start gap-4 h-12 text-sm text-gray-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-cyan-400/30 transition-all duration-300 group font-medium"
                  onClick={() => onTabChange(item.id)}
                >
                  <Icon size={20} className="group-hover:text-cyan-300" />
                  <span>{item.label}</span>
                  
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg"></div>
                </Button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="p-6 border-t border-cyan-400/30 bg-black/20 backdrop-blur-sm">
          <div className="relative overflow-hidden rounded-xl p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/50">
            <div className="absolute inset-0 bg-green-500/10 blur-xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
                <span className="text-sm font-bold text-green-300">Health Status</span>
              </div>
              <p className="text-xs text-green-200 font-medium">
                Everything looks good! Next checkup in 6 days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}