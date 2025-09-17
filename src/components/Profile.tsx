import { useState } from 'react';
import { Edit, Plus, Baby, Calendar, MapPin, Phone, Mail, User, Heart, Shield, Clock, LogOut } from 'lucide-react';
import { useAuth } from './auth/AuthProvider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ChildRegistrationForm } from './ChildRegistrationForm';
import { useDevice } from './ui/use-device';

interface Child {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  weight: string;
  height: string;
  bloodType?: string;
  allergies?: string[];
  vaccinations: string[];
  nextCheckup: string;
}

interface Mother {
  id: string;
  name: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  pregnancy: {
    isPregnant: boolean;
    dueDate?: string;
    weeksPregnant?: number;
    complications?: string[];
  };
  medicalHistory: {
    bloodType: string;
    allergies: string[];
    conditions: string[];
  };
  children: Child[];
}

// Mock data
const mockMother: Mother = {
  id: '1',
  name: 'Mary Kinyua',
  dateOfBirth: '1995-08-15',
  phone: '+254 712 345 678',
  email: 'mary.kinyua@email.com',
  address: 'Kiambu County, Kenya',
  emergencyContact: {
    name: 'John Kinyua',
    phone: '+254 722 345 678',
    relationship: 'Husband'
  },
  pregnancy: {
    isPregnant: true,
    dueDate: '2025-03-15',
    weeksPregnant: 28,
    complications: []
  },
  medicalHistory: {
    bloodType: 'O+',
    allergies: [],
    conditions: ['Previous C-section']
  },
  children: [
    {
      id: '1',
      name: 'Grace Kinyua',
      dateOfBirth: '2022-05-20',
      gender: 'female',
      weight: '12.5 kg',
      height: '85 cm',
      bloodType: 'O+',
      allergies: [],
      vaccinations: ['BCG', 'Polio', 'DPT', 'Measles', 'Yellow Fever'],
      nextCheckup: '2025-02-15'
    }
  ]
};

export function Profile() {
  const { user, logout } = useAuth();
  const [mother, setMother] = useState<Mother>({
    ...mockMother,
    name: user?.parentName || mockMother.name,
    email: user?.email || mockMother.email,
    phone: user?.phone || mockMother.phone,
    children: user?.childName ? [{
      ...mockMother.children[0],
      name: user.childName
    }] : mockMother.children
  });
  const [isChildRegistrationOpen, setIsChildRegistrationOpen] = useState(false);
  const deviceType = useDevice();

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const calculateChildAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    const diffInMonths = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
    
    if (diffInMonths < 12) {
      return `${diffInMonths} months`;
    } else {
      const years = Math.floor(diffInMonths / 12);
      const months = diffInMonths % 12;
      return months > 0 ? `${years}y ${months}m` : `${years} years`;
    }
  };

  const handleChildRegistration = (childData: any) => {
    const newChild: Child = {
      id: Date.now().toString(),
      ...childData,
      vaccinations: [],
      nextCheckup: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    
    setMother(prev => ({
      ...prev,
      children: [...prev.children, newChild]
    }));
    
    setIsChildRegistrationOpen(false);
  };

  if (deviceType === 'mobile') {
    return <MobileProfile mother={mother} isChildRegistrationOpen={isChildRegistrationOpen} setIsChildRegistrationOpen={setIsChildRegistrationOpen} handleChildRegistration={handleChildRegistration} calculateAge={calculateAge} calculateChildAge={calculateChildAge} />;
  } else if (deviceType === 'tablet') {
    return <TabletProfile mother={mother} isChildRegistrationOpen={isChildRegistrationOpen} setIsChildRegistrationOpen={setIsChildRegistrationOpen} handleChildRegistration={handleChildRegistration} calculateAge={calculateAge} calculateChildAge={calculateChildAge} />;
  } else {
    return <DesktopProfile mother={mother} isChildRegistrationOpen={isChildRegistrationOpen} setIsChildRegistrationOpen={setIsChildRegistrationOpen} handleChildRegistration={handleChildRegistration} calculateAge={calculateAge} calculateChildAge={calculateChildAge} />;
  }
}

function DesktopProfile({ mother, isChildRegistrationOpen, setIsChildRegistrationOpen, handleChildRegistration, calculateAge, calculateChildAge }: any) {
  const { logout } = useAuth();
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information and children's profiles</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Edit size={16} />
            Edit Profile
          </Button>
          <Button variant="outline" className="gap-2 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={logout}>
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Mother's Profile */}
        <div className="col-span-8 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-6">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                    {mother.name.split(' ').map((n: string) => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg">{mother.name}</h3>
                    <p className="text-muted-foreground">Age: {calculateAge(mother.dateOfBirth)} years</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Phone size={14} />
                      <span className="text-sm">{mother.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Mail size={14} />
                      <span className="text-sm">{mother.email}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin size={14} />
                      <span className="text-sm">{mother.address}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Medical Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Shield size={14} />
                        <span className="text-sm">Blood Type: {mother.medicalHistory.bloodType}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart size={14} />
                        <span className="text-sm">
                          {mother.medicalHistory.conditions.length > 0 
                            ? `Conditions: ${mother.medicalHistory.conditions.join(', ')}` 
                            : 'No known conditions'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone size={20} />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="font-semibold">{mother.emergencyContact.name}</p>
                  <p className="text-sm text-muted-foreground">{mother.emergencyContact.relationship}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm">{mother.emergencyContact.phone}</p>
                </div>
                <div className="flex items-center">
                  <Button variant="outline" size="sm">
                    <Phone size={14} className="mr-1" />
                    Call Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pregnancy Status */}
        <div className="col-span-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Baby size={20} />
                Pregnancy Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mother.pregnancy.isPregnant ? (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {mother.pregnancy.weeksPregnant} weeks
                    </div>
                    <p className="text-sm text-muted-foreground">pregnant</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Due Date:</span>
                      <span className="text-sm font-medium">
                        {new Date(mother.pregnancy.dueDate!).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Days Remaining:</span>
                      <span className="text-sm font-medium">
                        {Math.ceil((new Date(mother.pregnancy.dueDate!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                      </span>
                    </div>
                  </div>
                  
                  <Badge variant="secondary" className="w-full justify-center">
                    Second Trimester
                  </Badge>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-muted-foreground">Not currently pregnant</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Children Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Baby size={20} />
              My Children ({mother.children.length})
            </CardTitle>
            <Dialog open={isChildRegistrationOpen} onOpenChange={setIsChildRegistrationOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus size={16} />
                  Add Child
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Register New Child</DialogTitle>
                  <DialogDescription>
                    Add your child's information to track their health and development
                  </DialogDescription>
                </DialogHeader>
                <ChildRegistrationForm onSubmit={handleChildRegistration} onCancel={() => setIsChildRegistrationOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {mother.children.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {mother.children.map((child) => (
                <Card key={child.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                            {child.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{child.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Age: {calculateChildAge(child.dateOfBirth)} • {child.gender}
                          </p>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-xs">Weight: {child.weight}</span>
                            <span className="text-xs">Height: {child.height}</span>
                            {child.bloodType && <span className="text-xs">Blood: {child.bloodType}</span>}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar size={14} />
                          <span className="text-sm">Next Checkup: {new Date(child.nextCheckup).toLocaleDateString()}</span>
                        </div>
                        <Badge variant="outline" className="mb-2">
                          {child.vaccinations.length} Vaccinations
                        </Badge>
                        <div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Baby size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="font-semibold mb-2">No children registered yet</h3>
              <p className="text-muted-foreground mb-4">
                When you give birth, you can register your child here to track their health and development.
              </p>
              <Dialog open={isChildRegistrationOpen} onOpenChange={setIsChildRegistrationOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus size={16} className="mr-2" />
                    Register First Child
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function TabletProfile({ mother, isChildRegistrationOpen, setIsChildRegistrationOpen, handleChildRegistration, calculateAge, calculateChildAge }: any) {
  const { logout } = useAuth();
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your information and children</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Edit size={14} />
            Edit
          </Button>
          <Button variant="outline" size="sm" className="gap-2 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={logout}>
            <LogOut size={14} />
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  {mother.name.split(' ').map((n: string) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{mother.name}</h3>
                <p className="text-sm text-muted-foreground">Age: {calculateAge(mother.dateOfBirth)} years</p>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={12} />
                <span>{mother.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={12} />
                <span>{mother.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={12} />
                <span>{mother.address}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Pregnancy Status</CardTitle>
          </CardHeader>
          <CardContent>
            {mother.pregnancy.isPregnant ? (
              <div className="text-center space-y-3">
                <div className="text-2xl font-bold text-purple-600">
                  {mother.pregnancy.weeksPregnant} weeks
                </div>
                <Badge variant="secondary">Second Trimester</Badge>
                <p className="text-sm">Due: {new Date(mother.pregnancy.dueDate!).toLocaleDateString()}</p>
              </div>
            ) : (
              <p className="text-center text-muted-foreground">Not currently pregnant</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>My Children ({mother.children.length})</CardTitle>
            <Dialog open={isChildRegistrationOpen} onOpenChange={setIsChildRegistrationOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus size={14} />
                  Add Child
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Register New Child</DialogTitle>
                  <DialogDescription>
                    Add your child's information to track their development
                  </DialogDescription>
                </DialogHeader>
                <ChildRegistrationForm onSubmit={handleChildRegistration} onCancel={() => setIsChildRegistrationOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {mother.children.length > 0 ? (
            <div className="space-y-3">
              {mother.children.map((child) => (
                <Card key={child.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-sm">
                            {child.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-sm">{child.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {calculateChildAge(child.dateOfBirth)} • {child.gender}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Baby size={32} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground">No children registered yet</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function MobileProfile({ mother, isChildRegistrationOpen, setIsChildRegistrationOpen, handleChildRegistration, calculateAge, calculateChildAge }: any) {
  const { logout } = useAuth();
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">My Profile</h1>
          <p className="text-sm text-muted-foreground">Manage your information</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={logout}>
          <LogOut size={14} />
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                {mother.name.split(' ').map((n: string) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{mother.name}</h3>
              <p className="text-sm text-muted-foreground">Age: {calculateAge(mother.dateOfBirth)} years</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Phone size={14} />
              <span>{mother.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail size={14} />
              <span>{mother.email}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {mother.pregnancy.isPregnant && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Pregnancy Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-3">
              <div className="text-xl font-bold text-purple-600">
                {mother.pregnancy.weeksPregnant} weeks pregnant
              </div>
              <Badge variant="secondary">Second Trimester</Badge>
              <p className="text-sm">Due: {new Date(mother.pregnancy.dueDate!).toLocaleDateString()}</p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">My Children</CardTitle>
            <Dialog open={isChildRegistrationOpen} onOpenChange={setIsChildRegistrationOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1">
                  <Plus size={14} />
                  Add
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm max-h-[90vh] overflow-y-auto mx-4">
                <DialogHeader>
                  <DialogTitle>Register Child</DialogTitle>
                </DialogHeader>
                <ChildRegistrationForm onSubmit={handleChildRegistration} onCancel={() => setIsChildRegistrationOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {mother.children.length > 0 ? (
            <div className="space-y-3">
              {mother.children.map((child) => (
                <div key={child.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-sm">
                        {child.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-sm">{child.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {calculateChildAge(child.dateOfBirth)}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Baby size={32} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground mb-3">No children registered yet</p>
              <Dialog open={isChildRegistrationOpen} onOpenChange={setIsChildRegistrationOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus size={14} className="mr-1" />
                    Register Child
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}