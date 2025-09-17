import { useState } from 'react';
import { Eye, EyeOff, User, Baby, Mail, Phone, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { MCHLogo } from '../MCHLogo';
import { useDevice } from '../ui/use-device';

interface SignupData {
  parentName: string;
  childName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface SignupProps {
  onSignup: (data: SignupData) => void;
  onSwitchToLogin: () => void;
  error?: string;
  isLoading?: boolean;
}

export function Signup({ onSignup, onSwitchToLogin, error, isLoading }: SignupProps) {
  const [formData, setFormData] = useState<SignupData>({
    parentName: '',
    childName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);
  const deviceType = useDevice();

  const handleInputChange = (field: keyof SignupData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      return;
    }
    
    if (Object.values(formData).every(value => value.trim() !== '')) {
      onSignup(formData);
    }
  };

  const isStep1Valid = formData.parentName && formData.childName;
  const isStep2Valid = formData.email && formData.phone && 
                      formData.password && formData.confirmPassword &&
                      formData.password === formData.confirmPassword;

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
            <CardTitle className="text-2xl md:text-3xl">Create Account</CardTitle>
            <CardDescription className="text-muted-foreground mt-2">
              Join MCH Connect to access comprehensive maternal and child health support
            </CardDescription>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className={`h-2 w-8 rounded-full transition-colors ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`h-2 w-8 rounded-full transition-colors ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="parentName">Full Name (Parent/Guardian)</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="parentName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.parentName}
                      onChange={(e) => handleInputChange('parentName', e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="childName">Child's Full Name</Label>
                  <div className="relative">
                    <Baby className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="childName"
                      type="text"
                      placeholder="Enter your child's full name"
                      value={formData.childName}
                      onChange={(e) => handleInputChange('childName', e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <Button 
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={!isStep1Valid}
                >
                  <span className="flex items-center gap-2">
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signupPhone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signupPhone"
                      type="tel"
                      placeholder="0712345678"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="pl-10 bg-input-background border-border/50 focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signupPassword">Password</Label>
                  <div className="relative">
                    <Input
                      id="signupPassword"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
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

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className="pr-10 bg-input-background border-border/50 focus:border-primary"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-destructive">Passwords do not match</p>
                  )}
                </div>

                {error && (
                  <div className="text-destructive bg-destructive/10 px-3 py-2 rounded-md border border-destructive/20">
                    {error}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  
                  <Button 
                    type="submit" 
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={isLoading || !isStep2Valid}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Creating Account...
                      </span>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </div>
              </>
            )}
          </form>

          <div className="text-center pt-4 border-t border-border/50">
            <p className="text-muted-foreground">
              Already have an account?{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-primary hover:underline transition-colors"
              >
                Sign In
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}