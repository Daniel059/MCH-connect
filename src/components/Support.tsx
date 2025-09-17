import { Users, MessageCircle, Phone, MapPin, Clock, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';

interface SupportGroup {
  id: string;
  name: string;
  description: string;
  members: number;
  nextMeeting: string;
  location: string;
  type: 'local' | 'online';
}

interface ForumPost {
  id: string;
  author: string;
  title: string;
  preview: string;
  replies: number;
  timeAgo: string;
  category: string;
}

const supportGroups: SupportGroup[] = [
  {
    id: '1',
    name: 'New Mothers Circle - Kiambu',
    description: 'Support group for new mothers in Kiambu area',
    members: 24,
    nextMeeting: 'Saturday 10:00 AM',
    location: 'Kiambu Community Center',
    type: 'local'
  },
  {
    id: '2',
    name: 'Single Fathers Support',
    description: 'Online community for single fathers raising children',
    members: 156,
    nextMeeting: 'Wednesday 7:00 PM',
    location: 'Online Meeting',
    type: 'online'
  }
];

const forumPosts: ForumPost[] = [
  {
    id: '1',
    author: 'Grace M.',
    title: 'Tips for managing morning sickness?',
    preview: 'I\'m 8 weeks pregnant and struggling with nausea. What helped you?',
    replies: 12,
    timeAgo: '2 hours ago',
    category: 'Pregnancy'
  },
  {
    id: '2',
    author: 'John K.',
    title: 'First-time dad feeling overwhelmed',
    preview: 'My wife just gave birth and I feel unprepared. Any advice?',
    replies: 8,
    timeAgo: '5 hours ago',
    category: 'New Parents'
  },
  {
    id: '3',
    author: 'Mary W.',
    title: 'Breastfeeding challenges',
    preview: 'Baby is having trouble latching. Should I be concerned?',
    replies: 15,
    timeAgo: '1 day ago',
    category: 'Feeding'
  }
];

export function Support() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium">Community Support</h2>
        <Button variant="outline" size="sm">
          Join Group
        </Button>
      </div>

      {/* Emergency Contacts */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-red-800">
            <Phone className="text-red-600" size={20} />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">Kiambu Hospital Emergency</span>
            <Button variant="destructive" size="sm">
              Call 911
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Maternity Ward</span>
            <Button variant="outline" size="sm">
              067-123-456
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Support Groups */}
      <div className="space-y-3">
        <h3 className="font-medium">Support Groups</h3>
        
        {supportGroups.map((group) => (
          <Card key={group.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1">{group.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{group.description}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users size={12} />
                      <span>{group.members} members</span>
                    </div>
                    <Badge variant={group.type === 'local' ? 'default' : 'secondary'} className="text-xs">
                      {group.type}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={14} />
                  <span>Next meeting: {group.nextMeeting}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={14} />
                  <span>{group.location}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Learn More
                </Button>
                <Button size="sm" className="flex-1">
                  Join Group
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Community Forum */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Community Discussions</h3>
          <Button variant="outline" size="sm">
            New Post
          </Button>
        </div>
        
        {forumPosts.map((post) => (
          <Card key={post.id} className="hover:shadow-sm transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{post.author}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
                  </div>
                  
                  <h4 className="font-medium text-sm mb-1">{post.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {post.preview}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MessageCircle size={12} />
                        <span>{post.replies} replies</span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm">
                      <Heart size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Need Help?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" className="w-full justify-start" size="sm">
            <MessageCircle size={16} className="mr-2" />
            Chat with Health Worker
          </Button>
          <Button variant="outline" className="w-full justify-start" size="sm">
            <Phone size={16} className="mr-2" />
            Schedule Consultation
          </Button>
          <Button variant="outline" className="w-full justify-start" size="sm">
            <MapPin size={16} className="mr-2" />
            Find Nearest Clinic
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}