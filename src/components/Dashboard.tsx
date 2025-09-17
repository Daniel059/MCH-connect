import { Calendar, MapPin, AlertCircle, Heart, Baby, Users, TrendingUp, Clock, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useDevice } from './ui/use-device';

export function Dashboard() {
  const deviceType = useDevice();

  if (deviceType === 'mobile') {
    return <MobileDashboard />;
  } else if (deviceType === 'tablet') {
    return <TabletDashboard />;
  } else {
    return <DesktopDashboard />;
  }
}

function DesktopDashboard() {
  return (
    <div className="p-8 space-y-8 max-w-none">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 p-8 rounded-2xl border border-purple-100">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Good morning, Mary!</h2>
            <p className="text-base text-muted-foreground mb-4">
              You're in your 28th week of pregnancy. Your baby is about the size of a large eggplant.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" />
                <span className="text-sm">Due: March 15, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart size={18} className="text-red-500" />
                <span className="text-sm">Baby is active today</span>
              </div>
            </div>
          </div>
          <div className="w-80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Pregnancy Progress</span>
              <span className="text-sm font-medium">28/40 weeks</span>
            </div>
            <Progress value={70} className="h-3 mb-2" />
            <p className="text-xs text-muted-foreground">12 weeks remaining</p>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Column - Primary Content (8 columns) */}
        <div className="col-span-8 space-y-8">
          {/* Quick Actions Grid */}
          <div className="grid grid-cols-4 gap-6">
            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Calendar className="text-blue-600" size={32} />
                  <Badge variant="secondary">In 6 days</Badge>
                </div>
                <h3 className="font-semibold mb-1">Next Appointment</h3>
                <p className="text-sm text-muted-foreground mb-2">Prenatal Checkup</p>
                <p className="text-xs text-muted-foreground">Dec 20, 2:00 PM</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <MapPin className="text-green-600" size={32} />
                  <Badge variant="secondary">2.5 km</Badge>
                </div>
                <h3 className="font-semibold mb-1">Nearest Clinic</h3>
                <p className="text-sm text-muted-foreground mb-2">Kiambu Health Center</p>
                <p className="text-xs text-muted-foreground">Open 24/7</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Baby className="text-purple-600" size={32} />
                  <Badge variant="secondary">Active</Badge>
                </div>
                <h3 className="font-semibold mb-1">Baby Movement</h3>
                <p className="text-sm text-muted-foreground mb-2">12 kicks today</p>
                <p className="text-xs text-muted-foreground">Last: 2 hours ago</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Heart className="text-orange-600" size={32} />
                  <Badge variant="secondary">Good</Badge>
                </div>
                <h3 className="font-semibold mb-1">Health Status</h3>
                <p className="text-sm text-muted-foreground mb-2">All vitals normal</p>
                <p className="text-xs text-muted-foreground">Last check: Yesterday</p>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Health Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="text-blue-600" size={24} />
                This Week's Health Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h4 className="font-semibold mb-2">Week 28 Milestones</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your baby's brain is developing rapidly. They can now dream and have sleep cycles!
                  </p>
                  <Button size="sm" variant="outline">Learn More</Button>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h4 className="font-semibold mb-2">Nutrition Focus</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Include more iron-rich foods like spinach and lean meats in your diet.
                  </p>
                  <Button size="sm" variant="outline">View Meal Plans</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Activities */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Activities</CardTitle>
                <Button variant="outline" size="sm">
                  <Plus size={16} className="mr-1" />
                  Add Activity
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-accent/30 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Calendar className="text-blue-600" size={18} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Prenatal Yoga Class</h4>
                    <p className="text-sm text-muted-foreground">Tomorrow, 10:00 AM at Community Center</p>
                  </div>
                  <Button variant="outline" size="sm">Join</Button>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-accent/30 rounded-lg">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <Users className="text-purple-600" size={18} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">New Mothers Support Group</h4>
                    <p className="text-sm text-muted-foreground">Saturday, 10:00 AM at Health Center</p>
                  </div>
                  <Button variant="outline" size="sm">RSVP</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Sidebar Content (4 columns) */}
        <div className="col-span-4 space-y-6">
          {/* Health Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="text-amber-500" size={20} />
                Today's Reminders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Heart className="text-blue-600" size={16} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">Prenatal Vitamins</p>
                  <p className="text-xs text-muted-foreground">Take with breakfast</p>
                </div>
                <Badge variant="secondary">8:00 AM</Badge>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="bg-green-100 p-2 rounded-full">
                  <Baby className="text-green-600" size={16} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">Kick Count</p>
                  <p className="text-xs text-muted-foreground">Track baby movements</p>
                </div>
                <Badge variant="outline">Pending</Badge>
              </div>

              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <div className="bg-purple-100 p-2 rounded-full">
                  <Clock className="text-purple-600" size={16} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">Evening Walk</p>
                  <p className="text-xs text-muted-foreground">30 minutes light exercise</p>
                </div>
                <Badge variant="secondary">6:00 PM</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Health Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Blood Pressure</span>
                <span className="font-medium">120/80 mmHg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Weight Gain</span>
                <span className="font-medium">+12 kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Baby Weight (est.)</span>
                <span className="font-medium">1.1 kg</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Next Appointment</span>
                <span className="font-medium">6 days</span>
              </div>
            </CardContent>
          </Card>

          {/* Community Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Community Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>SA</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">Sarah A.</p>
                  <p className="text-xs text-muted-foreground">Shared a tip about managing morning sickness</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>JM</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">Jane M.</p>
                  <p className="text-xs text-muted-foreground">Asked about baby movement patterns</p>
                  <p className="text-xs text-muted-foreground">4 hours ago</p>
                </div>
              </div>

              <Button variant="outline" size="sm" className="w-full">
                View All Discussions
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function TabletDashboard() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-foreground mb-1">Welcome back, Mary</h2>
            <p className="text-sm text-muted-foreground">Your pregnancy journey: 28 weeks</p>
          </div>
          <div className="md:w-80">
            <Progress value={70} className="mt-2 md:mt-0" />
            <p className="text-xs text-muted-foreground mt-1">Due date: March 15, 2025</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4 text-center">
            <Calendar className="text-primary mx-auto mb-2" size={24} />
            <h3 className="font-medium text-sm">Next Visit</h3>
            <p className="text-xs text-muted-foreground">Dec 20, 2pm</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4 text-center">
            <MapPin className="text-green-600 mx-auto mb-2" size={24} />
            <h3 className="font-medium text-sm">Nearest Clinic</h3>
            <p className="text-xs text-muted-foreground">2.5 km away</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-4 text-center">
            <Baby className="text-purple-600 mx-auto mb-2" size={24} />
            <h3 className="font-medium text-sm">Baby Active</h3>
            <p className="text-xs text-muted-foreground">12 kicks today</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4 text-center">
            <Heart className="text-orange-600 mx-auto mb-2" size={24} />
            <h3 className="font-medium text-sm">Health Good</h3>
            <p className="text-xs text-muted-foreground">All normal</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* Health Tips */}
          <Card>
            <CardHeader>
              <CardTitle>This Week's Health Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Week 28: Third Trimester</h4>
                <p className="text-sm text-muted-foreground">
                  Your baby is now about the size of a large eggplant. Continue with regular checkups 
                  and monitor baby movements daily.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Health Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="text-amber-500" size={18} />
                Reminders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Heart className="text-blue-600" size={14} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Prenatal vitamins</p>
                  <p className="text-xs text-muted-foreground">8:00 AM daily</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MobileDashboard() {
  return (
    <div className="p-4 space-y-4">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg">
        <h2 className="font-medium mb-1">Welcome back, Mary</h2>
        <p className="text-sm text-muted-foreground">Your pregnancy journey: 28 weeks</p>
        <Progress value={70} className="mt-2" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
          <Calendar className="text-primary" size={24} />
          <span className="text-sm">Next Appointment</span>
          <span className="text-xs text-muted-foreground">Dec 20, 2pm</span>
        </Button>
        
        <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
          <MapPin className="text-primary" size={24} />
          <span className="text-sm">Nearest Clinic</span>
          <span className="text-xs text-muted-foreground">2.5 km away</span>
        </Button>
      </div>

      {/* Health Alerts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertCircle className="text-amber-500" size={20} />
            Health Reminders
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <Heart className="text-blue-600" size={16} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Take your prenatal vitamins</p>
              <p className="text-xs text-muted-foreground">Daily reminder at 8:00 AM</p>
            </div>
            <Badge variant="secondary" className="text-xs">Today</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Tips */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">This Week's Tip</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-blue-50 p-3 rounded-lg">
            <h4 className="font-medium text-sm mb-1">Week 28: Third Trimester</h4>
            <p className="text-sm text-muted-foreground">
              Your baby is now about the size of a large eggplant. Continue with regular checkups 
              and monitor baby movements daily.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}