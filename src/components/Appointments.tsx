import { Calendar, Clock, MapPin, User, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Appointment {
  id: string;
  type: string;
  date: string;
  time: string;
  provider: string;
  location: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

const appointments: Appointment[] = [
  {
    id: '1',
    type: 'Prenatal Checkup',
    date: 'Dec 20, 2024',
    time: '2:00 PM',
    provider: 'Dr. Sarah Wanjiku',
    location: 'Kiambu Health Center',
    status: 'upcoming'
  },
  {
    id: '2',
    type: 'Ultrasound Scan',
    date: 'Jan 15, 2025',
    time: '10:30 AM',
    provider: 'Dr. John Mwangi',
    location: 'Thika District Hospital',
    status: 'upcoming'
  },
  {
    id: '3',
    type: 'Routine Checkup',
    date: 'Nov 28, 2024',
    time: '3:15 PM',
    provider: 'Nurse Jane Achieng',
    location: 'Kiambu Health Center',
    status: 'completed'
  }
];

export function Appointments() {
  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg lg:text-xl font-medium">Appointments</h2>
        <Button size="sm" className="flex items-center gap-1 self-start sm:self-auto">
          <Plus size={16} />
          Book Appointment
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        <Card className="text-center">
          <CardContent className="p-3 lg:p-4">
            <div className="text-lg lg:text-xl font-medium text-primary">2</div>
            <div className="text-xs text-muted-foreground">Upcoming</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-3 lg:p-4">
            <div className="text-lg lg:text-xl font-medium text-green-600">5</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-3 lg:p-4">
            <div className="text-lg lg:text-xl font-medium text-amber-600">6</div>
            <div className="text-xs text-muted-foreground">Days Until Next</div>
          </CardContent>
        </Card>
        <Card className="text-center hidden lg:block">
          <CardContent className="p-4">
            <div className="text-xl font-medium text-blue-600">28</div>
            <div className="text-xs text-muted-foreground">Weeks Pregnant</div>
          </CardContent>
        </Card>
        <Card className="text-center hidden lg:block">
          <CardContent className="p-4">
            <div className="text-xl font-medium text-purple-600">12</div>
            <div className="text-xs text-muted-foreground">Weeks Left</div>
          </CardContent>
        </Card>
        <Card className="text-center hidden lg:block">
          <CardContent className="p-4">
            <div className="text-xl font-medium text-pink-600">0</div>
            <div className="text-xs text-muted-foreground">Missed</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-medium text-base lg:text-lg">Upcoming Appointments</h3>
          
          {appointments
            .filter(apt => apt.status === 'upcoming')
            .map((appointment) => (
              <Card key={appointment.id} className="border-l-4 border-l-primary">
                <CardContent className="p-4 lg:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                        <h4 className="font-medium text-sm lg:text-base">{appointment.type}</h4>
                        <Badge variant="secondary" className="text-xs self-start">
                          {appointment.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar size={16} />
                          <span>{appointment.date}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock size={16} />
                          <span>{appointment.time}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User size={16} />
                          <span>{appointment.provider}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin size={16} />
                          <span>{appointment.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" size="sm" className="self-start lg:self-auto">
                      Reschedule
                    </Button>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      Get Directions
                    </Button>
                    <Button size="sm" className="flex-1">
                      Call Clinic
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {/* Calendar View */}
          <Card className="hidden lg:block">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Calendar View</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="bg-blue-50 p-2 rounded text-xs">
                  <div className="font-medium">Today</div>
                  <div className="text-muted-foreground">No appointments</div>
                </div>
                <div className="bg-green-50 p-2 rounded text-xs">
                  <div className="font-medium">Dec 20</div>
                  <div className="text-muted-foreground">Prenatal Checkup</div>
                </div>
                <div className="bg-purple-50 p-2 rounded text-xs">
                  <div className="font-medium">Jan 15</div>
                  <div className="text-muted-foreground">Ultrasound Scan</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Calendar size={16} className="mr-2" />
                View Full Calendar
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <MapPin size={16} className="mr-2" />
                Find Nearby Clinics
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Clock size={16} className="mr-2" />
                Set Reminders
              </Button>
            </CardContent>
          </Card>

          {/* Recent Appointments */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm">Recent Visits</h4>
            
            {appointments
              .filter(apt => apt.status === 'completed')
              .slice(0, 2)
              .map((appointment) => (
                <Card key={appointment.id} className="opacity-75">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h5 className="font-medium text-sm">{appointment.type}</h5>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <Calendar size={12} />
                          <span>{appointment.date}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Completed
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}