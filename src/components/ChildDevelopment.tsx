import { Baby, TrendingUp, Star, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface Milestone {
  id: string;
  title: string;
  description: string;
  expectedAge: string;
  status: 'completed' | 'due' | 'overdue';
  category: 'physical' | 'cognitive' | 'social' | 'language';
}

const milestones: Milestone[] = [
  {
    id: '1',
    title: 'First Smile',
    description: 'Baby smiles in response to your face or voice',
    expectedAge: '6-8 weeks',
    status: 'completed',
    category: 'social'
  },
  {
    id: '2',
    title: 'Holds Head Up',
    description: 'Can lift and hold head up while lying on tummy',
    expectedAge: '2-4 months',
    status: 'due',
    category: 'physical'
  },
  {
    id: '3',
    title: 'Follows Objects',
    description: 'Tracks moving objects with eyes',
    expectedAge: '2-3 months',
    status: 'completed',
    category: 'cognitive'
  },
  {
    id: '4',
    title: 'Makes Cooing Sounds',
    description: 'Makes happy gurgling and cooing sounds',
    expectedAge: '2-3 months',
    status: 'overdue',
    category: 'language'
  }
];

export function ChildDevelopment() {
  const completedMilestones = milestones.filter(m => m.status === 'completed').length;
  const progressPercentage = (completedMilestones / milestones.length) * 100;

  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg lg:text-xl font-medium">Development Tracker</h2>
        <Button variant="outline" size="sm" className="self-start sm:self-auto">
          Add Update
        </Button>
      </div>

      {/* Child Info Card */}
      <Card className="bg-gradient-to-r from-pink-50 to-blue-50">
        <CardContent className="p-4 lg:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-3 rounded-full">
                <Baby className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-medium">Baby Aisha</h3>
                <p className="text-sm text-muted-foreground">Born: Oct 15, 2024 • Age: 10 weeks</p>
              </div>
            </div>
            
            <div className="flex-1 lg:max-w-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Development Progress</span>
                <span className="text-sm font-medium">{completedMilestones}/{milestones.length}</span>
              </div>
              <Progress value={progressPercentage} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Card>
              <CardContent className="p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                  <CheckCircle size={16} />
                  <span className="font-medium">{completedMilestones}</span>
                </div>
                <p className="text-xs text-muted-foreground">Completed</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-amber-600 mb-1">
                  <TrendingUp size={16} />
                  <span className="font-medium">On Track</span>
                </div>
                <p className="text-xs text-muted-foreground">Development</p>
              </CardContent>
            </Card>

            <Card className="hidden lg:block">
              <CardContent className="p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                  <Star size={16} />
                  <span className="font-medium">10</span>
                </div>
                <p className="text-xs text-muted-foreground">Weeks Old</p>
              </CardContent>
            </Card>

            <Card className="hidden lg:block">
              <CardContent className="p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-purple-600 mb-1">
                  <Baby size={16} />
                  <span className="font-medium">4.2kg</span>
                </div>
                <p className="text-xs text-muted-foreground">Weight</p>
              </CardContent>
            </Card>
          </div>

          {/* Milestones */}
          <div className="space-y-4">
            <h3 className="font-medium text-base lg:text-lg">Recent Milestones</h3>
            
            {milestones.map((milestone) => {
              const statusColors = {
                completed: 'bg-green-100 text-green-800 border-green-200',
                due: 'bg-blue-100 text-blue-800 border-blue-200',
                overdue: 'bg-red-100 text-red-800 border-red-200'
              };
              
              const statusIcons = {
                completed: <CheckCircle size={16} className="text-green-600" />,
                due: <Star size={16} className="text-blue-600" />,
                overdue: <AlertTriangle size={16} className="text-red-600" />
              };

              return (
                <Card key={milestone.id} className={`border-l-4 ${
                  milestone.status === 'completed' ? 'border-l-green-500' :
                  milestone.status === 'due' ? 'border-l-blue-500' : 'border-l-red-500'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {statusIcons[milestone.status]}
                          <h4 className="font-medium text-sm">{milestone.title}</h4>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">
                          {milestone.description}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            Expected: {milestone.expectedAge}
                          </span>
                          <Badge variant="secondary" className="text-xs capitalize self-start">
                            {milestone.category}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <Badge variant="outline" className={`text-xs ${statusColors[milestone.status]} self-start`}>
                          {milestone.status}
                        </Badge>
                        {milestone.status !== 'completed' && (
                          <Button variant="outline" size="sm" className="whitespace-nowrap">
                            Mark Complete
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Growth Chart */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Growth Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Weight</span>
                  <span className="font-medium">4.2 kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Length</span>
                  <span className="font-medium">56 cm</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Head Circumference</span>
                  <span className="font-medium">38 cm</span>
                </div>
                
                <Button variant="outline" size="sm" className="w-full">
                  Record Measurements
                </Button>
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
                <Baby size={16} className="mr-2" />
                Add Photo
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <TrendingUp size={16} className="mr-2" />
                View Growth Chart
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Star size={16} className="mr-2" />
                Share Progress
              </Button>
            </CardContent>
          </Card>

          {/* Development Tips */}
          <Card className="hidden lg:block">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Development Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <h5 className="font-medium text-sm mb-1">Tummy Time</h5>
                  <p className="text-xs text-muted-foreground">5-10 minutes daily to strengthen neck muscles</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <h5 className="font-medium text-sm mb-1">Talk & Sing</h5>
                  <p className="text-xs text-muted-foreground">Help develop language skills early</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}