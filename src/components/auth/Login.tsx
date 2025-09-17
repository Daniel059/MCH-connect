import { useState } from 'react';
import { Eye, EyeOff, Phone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { MCHLogo } from '../MCHLogo';
import { useDevice } from '../ui/use-device';

interface LoginProps {
  onLogin: (phone: string, password: string) => void;
  onSwitchToSignup: () => void;
  error?: string;
  isLoading?: boolean;
}

export function Login({ onLogin, onSwitchToSignup, error, isLoading }: LoginProps) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const deviceType = useDevice();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && password) {
      onLogin(phone, password);
    }
  };

  const getLayoutClasses = () => {
    switch (deviceType) {
      case 'desktop':
        return 'min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/10 to-accent/20 p-8';
      case 'tablet':
        return 'min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/10 to-accent/20 p-6';
      default:
        return 'min-h-screen flex flex-col justify-center bg-gradient-to-b from-background via-secondary/10 to-accent/20 p-4';
    }
  };

  const getCardClasses = () => {
    switch (deviceType) {
      case 'desktop':
        return 'w-full max-w-md shadow-xl border-0 bg-card/95 backdrop-blur-sm';
      case 'tablet':
        return 'w-full max-w-sm shadow-lg border-0 bg-card/95 backdrop-blur-sm';
      default:
        return 'w-full shadow-lg border-0 bg-card/95 backdrop-blur-sm';
    }
  };

  return (
    <div className={getLayoutClasses()}>
      <Card className={getCardClasses()}>
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto">
            <MCHLogo className="h-12 w-12 md:h-16 md:w-16" />
          </div>
          <div>
            <CardTitle className="text-2xl md:text-3xl">Welcome Back</CardTitle>
            <CardDescription className="text-muted-foreground mt-2">
              Sign in to continue your maternal and child health journey
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0712345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10 bg-input-background border-border/50 focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10 bg-input-background border-border/50 focus:border-primary"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-destructive bg-destructive/10 px-3 py-2 rounded-md border border-destructive/20">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={isLoading || !phone || !password}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Signing In...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>

          <div className="text-center pt-4 border-t border-border/50">
            <p className="text-muted-foreground">
              Don't have an account?{' '}
              <button
                onClick={onSwitchToSignup}
                className="text-primary hover:underline transition-colors"
              >
                Create Account
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}