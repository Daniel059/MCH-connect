import { Phone, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { MCHLogo } from './MCHLogo';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="lg:hidden bg-card border-b border-border px-4 py-3 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MCHLogo size="sm" />
          <div>
            <h1 className="font-medium">{title}</h1>
            <p className="text-xs text-muted-foreground">Welcome back, Mary</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="destructive" 
            size="sm"
            className="flex items-center gap-1 px-2"
          >
            <Phone size={14} />
            <span className="text-xs">SOS</span>
          </Button>
          
          <Button variant="ghost" size="sm" className="relative p-2">
            <Bell size={18} />
            <span className="absolute -top-0.5 -right-0.5 bg-destructive text-destructive-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
              2
            </span>
          </Button>
          
          <Avatar className="h-7 w-7">
            <AvatarFallback className="text-xs">MK</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}