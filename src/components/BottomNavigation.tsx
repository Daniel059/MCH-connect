import { Home, Calendar, Baby, BookOpen, Users, User, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'appointments', label: 'Appts', icon: Calendar, badge: '2' },
  { id: 'child', label: 'Child', icon: Baby },
  { id: 'chat', label: 'Chat', icon: MessageCircle, badge: 'AI' },
  { id: 'support', label: 'Support', icon: Users, badge: '5' },
  { id: 'profile', label: 'Profile', icon: User },
];

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-2 safe-area-pb md:hidden">
      <div className="grid grid-cols-6 gap-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={`flex flex-col gap-1 h-16 p-2 relative ${
                isActive 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => onTabChange(item.id)}
            >
              <div className="relative">
                <Icon size={20} />
                {item.badge && (
                  <Badge 
                    variant={item.badge === 'AI' ? 'default' : 'destructive'} 
                    className={`absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-xs ${
                      item.badge === 'AI' 
                        ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0' 
                        : ''
                    }`}
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs leading-none">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}