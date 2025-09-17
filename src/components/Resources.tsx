import { BookOpen, Video, FileText, Search, Bookmark, Star, Filter, Heart, Baby, Apple, AlertTriangle, Calendar, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { useDevice } from './ui/use-device';

interface Resource {
  id: string;
  title: string;
  type: 'article' | 'video' | 'guide';
  category: string;
  duration?: string;
  rating: number;
  description: string;
  isBookmarked: boolean;
}

interface PregnancyCareContent {
  id: string;
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  color: string;
  content: {
    overview: string;
    keyPoints: string[];
    nutritionTips: string[];
    warningSignsTitle?: string;
    warningSigns?: string[];
    appointments?: string[];
    localTips?: string[];
  };
}

const pregnancyCareData: PregnancyCareContent[] = [
  {
    id: 'first-trimester',
    title: 'First Trimester Care (Weeks 1-12)',
    icon: Heart,
    color: 'bg-pink-100 text-pink-700 border-pink-200',
    content: {
      overview: 'The first trimester is crucial for your baby\'s development. Focus on establishing healthy habits and attending regular prenatal checkups.',
      keyPoints: [
        'Take folic acid supplements (400-800 mcg daily)',
        'Attend your first prenatal appointment by 8-10 weeks',
        'Avoid alcohol, smoking, and harmful substances',
        'Get adequate rest (8-9 hours of sleep)',
        'Stay hydrated - drink 8-10 glasses of water daily',
        'Begin prenatal vitamins as recommended by your healthcare provider'
      ],
      nutritionTips: [
        'Eat small, frequent meals to manage morning sickness',
        'Include iron-rich foods: sukuma wiki, spinach, lean meat',
        'Consume folate-rich foods: green leafy vegetables, beans, oranges',
        'Choose local fruits: mangoes, papayas, bananas for vitamins',
        'Include proteins: fish, chicken, beans, groundnuts',
        'Avoid raw or undercooked foods for safety'
      ],
      warningSignsTitle: 'When to Call Your Healthcare Provider',
      warningSigns: [
        'Severe nausea and vomiting (unable to keep food down)',
        'Vaginal bleeding or spotting',
        'Severe abdominal or pelvic pain',
        'Persistent headaches with vision changes',
        'High fever (above 38°C)',
        'Burning sensation when urinating'
      ],
      appointments: [
        'First prenatal visit (8-10 weeks)',
        'Blood tests for anemia, HIV, syphilis',
        'Urine tests to check for infections',
        'Blood pressure and weight monitoring',
        'Discussion of family medical history'
      ],
      localTips: [
        'Join a local mothers\' group for support',
        'Plan transportation to the nearest health facility',
        'Inform traditional birth attendants about your pregnancy',
        'Discuss cultural practices with your healthcare provider'
      ]
    }
  },
  {
    id: 'second-trimester',
    title: 'Second Trimester Care (Weeks 13-27)',
    icon: Baby,
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    content: {
      overview: 'The second trimester is often called the "golden period" of pregnancy. You may feel more energetic and experience fewer symptoms.',
      keyPoints: [
        'Continue prenatal vitamins and iron supplements',
        'Monitor baby movements (usually felt around 18-22 weeks)',
        'Attend regular prenatal checkups every 4 weeks',
        'Consider prenatal classes or education programs',
        'Practice good posture as your belly grows',
        'Wear comfortable, supportive clothing and shoes'
      ],
      nutritionTips: [
        'Increase caloric intake by 300-500 calories daily',
        'Focus on calcium-rich foods: milk, yogurt, sardines, sesame seeds',
        'Include vitamin D sources: fortified foods, safe sun exposure',
        'Eat local vegetables: carrots, sweet potatoes, tomatoes',
        'Choose healthy snacks: roasted groundnuts, fruits, yogurt',
        'Continue avoiding alcohol and limit caffeine intake'
      ],
      warningSignsTitle: 'Warning Signs in Second Trimester',
      warningSigns: [
        'Persistent or severe headaches',
        'Unusual swelling in face, hands, or feet',
        'Vaginal bleeding or unusual discharge',
        'Severe or persistent abdominal pain',
        'Decreased or absent baby movements after 22 weeks',
        'Signs of preterm labor: regular contractions, pelvic pressure'
      ],
      appointments: [
        'Ultrasound scan (18-22 weeks) for anatomy check',
        'Blood pressure and weight monitoring',
        'Urine tests for protein and sugar',
        'Glucose tolerance test (24-28 weeks)',
        'Discussion of birth plan and delivery options'
      ],
      localTips: [
        'Start preparing financially for delivery costs',
        'Identify skilled birth attendant or delivery facility',
        'Begin collecting items for baby and delivery',
        'Discuss feeding plans with family members'
      ]
    }
  },
  {
    id: 'third-trimester',
    title: 'Third Trimester Care (Weeks 28-40)',
    icon: Shield,
    color: 'bg-green-100 text-green-700 border-green-200',
    content: {
      overview: 'The final trimester focuses on preparing for birth and ensuring both you and your baby are healthy for delivery.',
      keyPoints: [
        'Attend prenatal visits every 2 weeks, then weekly after 36 weeks',
        'Monitor baby movements daily - should feel 10 movements in 2 hours',
        'Prepare your birth plan and discuss with healthcare provider',
        'Pack your hospital or birth center bag',
        'Learn signs of labor and when to go to the facility',
        'Get adequate rest and avoid strenuous activities'
      ],
      nutritionTips: [
        'Continue balanced diet with increased portions',
        'Focus on energy-rich foods: whole grains, sweet potatoes',
        'Include omega-3 rich foods: fish, walnuts for brain development',
        'Eat frequent small meals to avoid heartburn',
        'Stay well-hydrated but manage frequent urination',
        'Avoid lying flat on your back; sleep on your side'
      ],
      warningSignsTitle: 'Signs of Labor and Emergency Warnings',
      warningSigns: [
        'Regular, painful contractions 5 minutes apart',
        'Water breaking (rupture of membranes)',
        'Severe abdominal pain or persistent backache',
        'Bright red vaginal bleeding',
        'Severe headaches with vision changes or swelling',
        'Decreased baby movements or no movements for several hours'
      ],
      appointments: [
        'Weekly prenatal visits after 36 weeks',
        'Group B strep testing (35-37 weeks)',
        'Cervical checks to assess readiness for labor',
        'Discussion of pain management options',
        'Final ultrasound if needed to check baby position'
      ],
      localTips: [
        'Ensure transportation plan to health facility is ready 24/7',
        'Prepare family members for your absence during delivery',
        'Stock up on nutritious foods for postpartum recovery',
        'Arrange for help with household duties after birth'
      ]
    }
  },
  {
    id: 'nutrition-guide',
    title: 'Pregnancy Nutrition Guide',
    icon: Apple,
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    content: {
      overview: 'Proper nutrition during pregnancy supports your baby\'s growth and keeps you healthy. Focus on locally available, nutritious foods.',
      keyPoints: [
        'Eat a variety of foods from all food groups daily',
        'Increase protein intake to support baby\'s growth',
        'Choose iron-rich foods to prevent anemia',
        'Include folate sources to prevent birth defects',
        'Ensure adequate calcium for bone development',
        'Stay hydrated throughout the day'
      ],
      nutritionTips: [
        'Local protein sources: beans, lentils, fish, chicken, eggs, groundnuts',
        'Iron-rich foods: red meat, liver, sukuma wiki, spinach, beans',
        'Folate foods: dark green vegetables, oranges, fortified cereals',
        'Calcium sources: milk, yogurt, small fish with bones, sesame seeds',
        'Local fruits: mangoes, papayas, oranges, bananas, avocados',
        'Whole grains: brown rice, whole wheat bread, millet, sorghum'
      ],
      warningSigns: [
        'Avoid raw or undercooked meat, fish, and eggs',
        'Don\'t eat unwashed fruits and vegetables',
        'Avoid unpasteurized dairy products',
        'Limit fish high in mercury (shark, swordfish)',
        'Don\'t consume alcohol or use tobacco',
        'Limit caffeine to 1-2 cups of tea/coffee per day'
      ],
      localTips: [
        'Shop at local markets for fresh, seasonal produce',
        'Grow your own vegetables if possible (sukuma wiki, spinach)',
        'Preserve foods safely to maintain nutritional value',
        'Cook foods thoroughly to prevent foodborne illness',
        'Discuss dietary restrictions with your healthcare provider',
        'Consider local food preparation methods that retain nutrients'
      ]
    }
  }
];

const resources: Resource[] = [
  {
    id: '1',
    title: 'Understanding Your Pregnancy Journey',
    type: 'guide',
    category: 'Pregnancy Basics',
    rating: 4.9,
    description: 'Comprehensive guide covering all three trimesters, what to expect, and how to prepare.',
    isBookmarked: true
  },
  {
    id: '2',
    title: 'Nutrition During Pregnancy: Local Foods Guide',
    type: 'article',
    category: 'Nutrition',
    rating: 4.8,
    description: 'Learn about the best local Kenyan foods for pregnancy nutrition and healthy meal planning.',
    isBookmarked: false
  },
  {
    id: '3',
    title: 'Recognizing Labor Signs',
    type: 'video',
    category: 'Birth Preparation',
    duration: '8:45',
    rating: 4.9,
    description: 'Visual guide to understanding when labor begins and when to seek medical care.',
    isBookmarked: true
  },
  {
    id: '4',
    title: 'Breastfeeding Preparation Guide',
    type: 'article',
    category: 'Postpartum Care',
    rating: 4.7,
    description: 'Everything you need to know about preparing for successful breastfeeding.',
    isBookmarked: false
  },
  {
    id: '5',
    title: 'Managing Common Pregnancy Discomforts',
    type: 'guide',
    category: 'Health & Wellness',
    rating: 4.6,
    description: 'Safe, natural remedies for morning sickness, heartburn, and other pregnancy symptoms.',
    isBookmarked: true
  },
  {
    id: '6',
    title: 'Birth Plan Template and Guide',
    type: 'article',
    category: 'Birth Preparation',
    rating: 4.8,
    description: 'Create a personalized birth plan that communicates your preferences to your healthcare team.',
    isBookmarked: false
  }
];

const categories = ['All', 'Pregnancy Basics', 'Nutrition', 'Health & Wellness', 'Birth Preparation', 'Postpartum Care', 'Emergency Care'];

export function Resources() {
  const deviceType = useDevice();

  if (deviceType === 'mobile') {
    return <MobileResources />;
  } else if (deviceType === 'tablet') {
    return <TabletResources />;
  } else {
    return <DesktopResources />;
  }
}

function DesktopResources() {
  const typeIcons = {
    article: <FileText size={18} />,
    video: <Video size={18} />,
    guide: <BookOpen size={18} />
  };

  return (
    <div className="p-8 space-y-8 max-w-none">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Pregnancy Care Resources</h2>
          <p className="text-muted-foreground">Evidence-based health information for expectant mothers and families</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Filter size={16} className="mr-1" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Bookmark size={16} className="mr-1" />
            My Saves
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="col-span-9 space-y-8">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <Input 
              placeholder="Search pregnancy topics, symptoms, or questions..." 
              className="pl-12 h-12 text-base"
            />
          </div>

          <Tabs defaultValue="pregnancy-care" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="pregnancy-care">Pregnancy Care Guide</TabsTrigger>
              <TabsTrigger value="resources">Articles & Videos</TabsTrigger>
            </TabsList>

            <TabsContent value="pregnancy-care" className="space-y-6 mt-6">
              {/* Featured Pregnancy Care Content */}
              <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="bg-purple-100 p-4 rounded-full">
                      <Heart className="text-purple-600" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">Complete Pregnancy Care Guide</h3>
                      <p className="text-muted-foreground mb-6">
                        Comprehensive care information organized by trimester, covering nutrition, warning signs, 
                        and prenatal care specific to expectant mothers in Kenya.
                      </p>
                      <div className="flex gap-3">
                        <Button>Explore Full Guide</Button>
                        <Button variant="outline">Download PDF</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pregnancy Care Accordion */}
              <Accordion type="single" collapsible className="space-y-4">
                {pregnancyCareData.map((section) => {
                  const Icon = section.icon;
                  return (
                    <AccordionItem key={section.id} value={section.id}>
                      <Card>
                        <AccordionTrigger className="p-6 hover:no-underline">
                          <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl ${section.color}`}>
                              <Icon size={24} />
                            </div>
                            <div className="text-left">
                              <h3 className="font-semibold">{section.title}</h3>
                              <p className="text-sm text-muted-foreground">{section.content.overview}</p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          <div className="grid grid-cols-2 gap-8">
                            {/* Key Points */}
                            <div>
                              <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <Shield size={18} className="text-blue-600" />
                                Essential Care Points
                              </h4>
                              <ul className="space-y-2">
                                {section.content.keyPoints.map((point, index) => (
                                  <li key={index} className="flex items-start gap-2 text-sm">
                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 shrink-0" />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Nutrition Tips */}
                            <div>
                              <h4 className="font-semibold mb-3 flex items-center gap-2">
                                <Apple size={18} className="text-green-600" />
                                Nutrition Guidelines
                              </h4>
                              <ul className="space-y-2">
                                {section.content.nutritionTips.map((tip, index) => (
                                  <li key={index} className="flex items-start gap-2 text-sm">
                                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 shrink-0" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Warning Signs */}
                          {section.content.warningSigns && (
                            <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-xl">
                              <h4 className="font-semibold mb-3 flex items-center gap-2 text-red-800">
                                <AlertTriangle size={18} className="text-red-600" />
                                {section.content.warningSignsTitle || 'Warning Signs'}
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                {section.content.warningSigns.map((warning, index) => (
                                  <div key={index} className="flex items-start gap-2 text-sm text-red-800">
                                    <AlertTriangle size={14} className="text-red-600 mt-1 shrink-0" />
                                    {warning}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Appointments */}
                          {section.content.appointments && (
                            <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-xl">
                              <h4 className="font-semibold mb-3 flex items-center gap-2 text-blue-800">
                                <Calendar size={18} className="text-blue-600" />
                                Prenatal Appointments
                              </h4>
                              <div className="grid grid-cols-1 gap-2">
                                {section.content.appointments.map((appointment, index) => (
                                  <div key={index} className="flex items-start gap-2 text-sm text-blue-800">
                                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 shrink-0" />
                                    {appointment}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Local Tips */}
                          {section.content.localTips && (
                            <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-xl">
                              <h4 className="font-semibold mb-3 flex items-center gap-2 text-green-800">
                                <Heart size={18} className="text-green-600" />
                                Local Community Tips
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                {section.content.localTips.map((tip, index) => (
                                  <div key={index} className="flex items-start gap-2 text-sm text-green-800">
                                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 shrink-0" />
                                    {tip}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </AccordionContent>
                      </Card>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </TabsContent>

            <TabsContent value="resources" className="space-y-6 mt-6">
              {/* Categories */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {categories.map((category) => (
                  <Badge 
                    key={category} 
                    variant="outline" 
                    className="whitespace-nowrap cursor-pointer hover:bg-primary hover:text-primary-foreground px-4 py-2"
                  >
                    {category}
                  </Badge>
                ))}
              </div>

              {/* Resource Grid */}
              <div className="grid grid-cols-2 gap-6">
                {resources.map((resource) => (
                  <Card key={resource.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          {typeIcons[resource.type]}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <h4 className="font-semibold text-base line-clamp-2">{resource.title}</h4>
                            <Button variant="ghost" size="sm" className="ml-2 shrink-0">
                              {resource.isBookmarked ? (
                                <Bookmark className="text-primary" size={18} fill="currentColor" />
                              ) : (
                                <Bookmark size={18} />
                              )}
                            </Button>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {resource.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Badge variant="secondary">
                                {resource.category}
                              </Badge>
                              {resource.duration && (
                                <span className="text-sm text-muted-foreground">{resource.duration}</span>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <Star className="text-yellow-500" size={14} fill="currentColor" />
                              <span className="text-sm text-muted-foreground">{resource.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="col-span-3 space-y-6">
          {/* Emergency Contact */}
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="text-red-600" size={20} />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-red-800 mb-3">
                For pregnancy emergencies, contact your healthcare provider immediately or call:
              </p>
              <Button variant="destructive" className="w-full">
                Call Emergency Line
              </Button>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Access</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Bookmark size={16} className="mr-2" />
                Saved Resources
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Video size={16} className="mr-2" />
                Video Library
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText size={16} className="mr-2" />
                Downloadable Guides
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar size={16} className="mr-2" />
                Appointment Reminders
              </Button>
            </CardContent>
          </Card>

          {/* Popular Topics */}
          <Card>
            <CardHeader>
              <CardTitle>Most Viewed This Week</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Nutrition During Pregnancy</span>
                <Badge variant="secondary">Popular</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Warning Signs to Watch</span>
                <Badge variant="secondary">Trending</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Labor Preparation</span>
                <Badge variant="outline">Rising</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Breastfeeding Guide</span>
                <Badge variant="outline">New</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Your Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Your Reading Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm">
                <p className="font-medium">Recently Read</p>
                <p className="text-muted-foreground">First Trimester Care</p>
                <p className="text-xs text-muted-foreground">Completed 2 hours ago</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">In Progress</p>
                <p className="text-muted-foreground">Nutrition Guide</p>
                <p className="text-xs text-muted-foreground">60% complete</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">Bookmarked</p>
                <p className="text-muted-foreground">Labor Signs Recognition</p>
                <p className="text-xs text-muted-foreground">For later reading</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function TabletResources() {
  const typeIcons = {
    article: <FileText size={16} />,
    video: <Video size={16} />,
    guide: <BookOpen size={16} />
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">Pregnancy Care Resources</h2>
          <p className="text-sm text-muted-foreground">Health information for expectant mothers</p>
        </div>
        <Button variant="outline" size="sm" className="self-start sm:self-auto">
          <Bookmark size={16} className="mr-1" />
          Saved
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
        <Input 
          placeholder="Search pregnancy topics..." 
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pregnancy-care" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pregnancy-care">Care Guide</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="pregnancy-care" className="space-y-4">
          {/* Featured */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Heart className="text-purple-600" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Complete Pregnancy Care Guide</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Comprehensive care information organized by trimester for expectant mothers in Kenya.
                  </p>
                  <Button size="sm">Explore Guide</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pregnancy Care Sections */}
          <Accordion type="single" collapsible className="space-y-3">
            {pregnancyCareData.map((section) => {
              const Icon = section.icon;
              return (
                <AccordionItem key={section.id} value={section.id}>
                  <Card>
                    <AccordionTrigger className="p-4 hover:no-underline">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${section.color}`}>
                          <Icon size={20} />
                        </div>
                        <div className="text-left">
                          <h4 className="font-medium text-sm">{section.title}</h4>
                          <p className="text-xs text-muted-foreground line-clamp-1">{section.content.overview}</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-4">
                        {/* Key Points */}
                        <div>
                          <h5 className="font-medium mb-2 text-sm">Essential Care</h5>
                          <ul className="space-y-1">
                            {section.content.keyPoints.slice(0, 3).map((point, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <div className="w-1 h-1 bg-blue-600 rounded-full mt-2 shrink-0" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Warning Signs */}
                        {section.content.warningSigns && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <h5 className="font-medium mb-2 text-sm text-red-800">Warning Signs</h5>
                            <div className="space-y-1">
                              {section.content.warningSigns.slice(0, 2).map((warning, index) => (
                                <div key={index} className="flex items-start gap-2 text-xs text-red-800">
                                  <AlertTriangle size={12} className="text-red-600 mt-0.5 shrink-0" />
                                  {warning}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              );
            })}
          </Accordion>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Badge 
                key={category} 
                variant="outline" 
                className="whitespace-nowrap cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Resource List */}
          <div className="space-y-4">
            {resources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      {typeIcons[resource.type]}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm line-clamp-2">{resource.title}</h4>
                        <Button variant="ghost" size="sm" className="ml-2 shrink-0">
                          {resource.isBookmarked ? (
                            <Bookmark className="text-primary" size={16} fill="currentColor" />
                          ) : (
                            <Bookmark size={16} />
                          )}
                        </Button>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {resource.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {resource.category}
                          </Badge>
                          {resource.duration && (
                            <span className="text-xs text-muted-foreground">{resource.duration}</span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Star className="text-yellow-500" size={12} fill="currentColor" />
                          <span className="text-xs text-muted-foreground">{resource.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MobileResources() {
  const typeIcons = {
    article: <FileText size={16} />,
    video: <Video size={16} />,
    guide: <BookOpen size={16} />
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-medium">Pregnancy Care</h2>
          <p className="text-sm text-muted-foreground">Health resources for expectant mothers</p>
        </div>
        <Button variant="outline" size="sm">
          <Bookmark size={16} />
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
        <Input 
          placeholder="Search pregnancy topics..." 
          className="pl-10"
        />
      </div>

      {/* Emergency Contact */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-600" size={20} />
            <div className="flex-1">
              <p className="font-medium text-sm text-red-800">Emergency Contact</p>
              <p className="text-xs text-red-700">For pregnancy emergencies</p>
            </div>
            <Button variant="destructive" size="sm">Call</Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="pregnancy-care" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pregnancy-care">Care Guide</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="pregnancy-care" className="space-y-4">
          {/* Featured */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="bg-purple-100 p-2 rounded-full">
                  <Heart className="text-purple-600" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm mb-1">Complete Care Guide</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Comprehensive pregnancy care information by trimester
                  </p>
                  <Button size="sm">Explore</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pregnancy Care Sections */}
          <Accordion type="single" collapsible className="space-y-3">
            {pregnancyCareData.map((section) => {
              const Icon = section.icon;
              return (
                <AccordionItem key={section.id} value={section.id}>
                  <Card>
                    <AccordionTrigger className="p-4 hover:no-underline">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${section.color}`}>
                          <Icon size={18} />
                        </div>
                        <div className="text-left">
                          <h4 className="font-medium text-sm">{section.title}</h4>
                          <p className="text-xs text-muted-foreground line-clamp-1">{section.content.overview}</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-3">
                        {/* Key Points */}
                        <div>
                          <h5 className="font-medium mb-2 text-sm">Essential Care</h5>
                          <ul className="space-y-1">
                            {section.content.keyPoints.slice(0, 3).map((point, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <div className="w-1 h-1 bg-blue-600 rounded-full mt-2 shrink-0" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Nutrition (first 2 tips) */}
                        <div>
                          <h5 className="font-medium mb-2 text-sm">Nutrition Tips</h5>
                          <ul className="space-y-1">
                            {section.content.nutritionTips.slice(0, 2).map((tip, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <div className="w-1 h-1 bg-green-600 rounded-full mt-2 shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Warning Signs */}
                        {section.content.warningSigns && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <h5 className="font-medium mb-2 text-sm text-red-800">Warning Signs</h5>
                            <div className="space-y-1">
                              {section.content.warningSigns.slice(0, 2).map((warning, index) => (
                                <div key={index} className="flex items-start gap-2 text-xs text-red-800">
                                  <AlertTriangle size={12} className="text-red-600 mt-0.5 shrink-0" />
                                  {warning}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <Button variant="outline" size="sm" className="w-full">
                          View Complete Section
                        </Button>
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              );
            })}
          </Accordion>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.slice(0, 4).map((category) => (
              <Badge 
                key={category} 
                variant="outline" 
                className="whitespace-nowrap cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Resource List */}
          <div className="space-y-3">
            {resources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      {typeIcons[resource.type]}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm line-clamp-2">{resource.title}</h4>
                        <Button variant="ghost" size="sm" className="ml-2 shrink-0">
                          {resource.isBookmarked ? (
                            <Bookmark className="text-primary" size={16} fill="currentColor" />
                          ) : (
                            <Bookmark size={16} />
                          )}
                        </Button>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {resource.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {resource.category}
                          </Badge>
                          {resource.duration && (
                            <span className="text-xs text-muted-foreground">{resource.duration}</span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Star className="text-yellow-500" size={12} fill="currentColor" />
                          <span className="text-xs text-muted-foreground">{resource.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}