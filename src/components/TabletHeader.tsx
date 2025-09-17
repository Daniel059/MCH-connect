import { Menu, Bell, Search, User } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { MCHLogo } from './MCHLogo';

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  badge?: string;
}

interface TabletHeaderProps {
  title: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
  navigationItems: NavigationItem[];
}

export function TabletHeader({ title, activeTab, onTabChange, navigationItems }: TabletHeaderProps) {
  return (
    <header className="bg-background border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Logo and Navigation */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <MCHLogo size="md" />
            <div>
              <h1 className="font-bold text-lg">MCH Connect</h1>
              <p className="text-xs text-muted-foreground">Maternal & Child Health</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="hidden md:flex">
            <div className="flex items-center gap-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`gap-2 relative ${
                      isActive ? 'shadow-sm' : 'text-muted-foreground hover:text-foreground'
                    }`}
                    onClick={() => onTabChange(item.id)}
                  >
                    <Icon size={16} />
                    <span className="hidden lg:inline">{item.label}</span>
                    {item.badge && (
                      <Badge 
                        variant="destructive" 
                        className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-xs"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </div>
          </nav>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu size={20} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <div className="flex items-center gap-3 mb-6">
                <MCHLogo size="md" />
                <div>
                  <h2 className="font-bold">MCH Connect</h2>
                  <p className="text-sm text-muted-foreground">Maternal & Child Health</p>
                </div>
              </div>
              
              <nav className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  
                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "default" : "ghost"}
                      className="w-full justify-start gap-3 h-12 relative"
                      onClick={() => onTabChange(item.id)}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                      {item.badge && (
                        <Badge 
                          variant="destructive" 
                          className="ml-auto h-5 w-5 p-0 flex items-center justify-center text-xs"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Button>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Right side - Search and User */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden lg:block">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-10 w-64"
            />
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell size={18} />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-xs"
            >
              3
            </Badge>
          </Button>

          {/* User Avatar */}
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                MK
              </AvatarFallback>
            </Avatar>
            <div className="hidden lg:block">
              <p className="text-sm font-medium">Mary Kinyua</p>
              <p className="text-xs text-muted-foreground">28 weeks pregnant</p>
            </div>
          </div>
        </div>
      </div>

      {/* Page Title */}
      <div className="mt-4">
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
    </header>
  );
}