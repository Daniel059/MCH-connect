import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Clock, AlertTriangle, Baby, Heart, Stethoscope, Phone, Plus, Sparkles, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';
import { useDevice } from './ui/use-device';

interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  category?: 'general' | 'pregnancy' | 'child' | 'emergency' | 'data';
  urgent?: boolean;
}

interface QuickQuestion {
  id: string;
  text: string;
  category: 'general' | 'pregnancy' | 'child' | 'emergency' | 'data';
  icon: React.ComponentType<{ size?: number }>;
}

const quickQuestions: QuickQuestion[] = [
  {
    id: '1',
    text: 'Is my baby\'s weight gain normal?',
    category: 'child',
    icon: Baby
  },
  {
    id: '2',
    text: 'What should I expect at 28 weeks pregnant?',
    category: 'pregnancy',
    icon: Heart
  },
  {
    id: '3',
    text: 'When should I be concerned about fever?',
    category: 'emergency',
    icon: AlertTriangle
  },
  {
    id: '4',
    text: 'How to interpret my child\'s growth chart?',
    category: 'data',
    icon: Stethoscope
  },
  {
    id: '5',
    text: 'Safe foods during pregnancy in Kenya',
    category: 'pregnancy',
    icon: Shield
  },
  {
    id: '6',
    text: 'Vaccination schedule for my 2-year-old',
    category: 'child',
    icon: Baby
  }
];

// Mock AI responses with health-focused content
const generateAIResponse = (message: string): { content: string; category: Message['category']; urgent?: boolean } => {
  const lowerMessage = message.toLowerCase();
  
  // Emergency detection
  if (lowerMessage.includes('emergency') || lowerMessage.includes('bleeding') || lowerMessage.includes('fever') || lowerMessage.includes('difficulty breathing')) {
    return {
      content: "⚠️ **IMPORTANT**: This sounds like it could be an emergency situation. Please contact your healthcare provider immediately or call emergency services (999) if this is urgent.\n\nFor immediate assistance:\n- Emergency: 999\n- Ambulance: 199\n- Health Hotline: 719\n\nWhile waiting for professional help, try to stay calm and monitor symptoms closely. If you'd like, I can provide some general guidance, but please prioritize getting professional medical attention.",
      category: 'emergency',
      urgent: true
    };
  }
  
  // Pregnancy-related responses
  if (lowerMessage.includes('28 weeks') || lowerMessage.includes('pregnant') || lowerMessage.includes('pregnancy')) {
    return {
      content: "At 28 weeks pregnant, you're entering the third trimester! 🤱\n\n**What to expect:**\n- Baby weighs about 2.2 pounds and is 14 inches long\n- You may experience increased back pain and shortness of breath\n- Baby's movements should be regular and strong\n- Time to start thinking about birth plans\n\n**Important this week:**\n- Continue taking prenatal vitamins\n- Monitor baby's movements daily\n- Stay hydrated and eat iron-rich foods\n- Consider enrolling in childbirth classes\n\n**Warning signs to watch for:**\n- Severe headaches\n- Vision changes\n- Sudden swelling\n- Decreased fetal movement\n\nWould you like specific information about nutrition or preparing for delivery?",
      category: 'pregnancy'
    };
  }
  
  // Weight/growth questions
  if (lowerMessage.includes('weight') || lowerMessage.includes('growth') || lowerMessage.includes('gain')) {
    return {
      content: "Let me help you understand healthy weight patterns! 📊\n\n**For children (0-2 years):**\n- Newborns typically lose 5-10% of birth weight in first week\n- Should regain birth weight by 2 weeks\n- Double birth weight by 4-6 months\n- Triple birth weight by 12 months\n\n**Growth indicators:**\n- Consistent growth along their percentile curve\n- Regular wet diapers (6+ per day for babies)\n- Alert and active periods\n- Meeting developmental milestones\n\n**When to consult healthcare provider:**\n- Crossing multiple percentile lines\n- No weight gain for 2+ weeks\n- Significant appetite changes\n- Unusual fatigue or irritability\n\n**For your area in Kenya:** Focus on locally available nutritious foods like sweet potatoes, beans, eggs, and locally grown vegetables.\n\nWould you like specific feeding recommendations for your child's age?",
      category: 'child'
    };
  }
  
  // Data interpretation
  if (lowerMessage.includes('chart') || lowerMessage.includes('data') || lowerMessage.includes('interpret') || lowerMessage.includes('understand')) {
    return {
      content: "I'd be happy to help you understand your health data! 📈\n\n**Growth Charts:**\n- Percentiles show how your child compares to others the same age\n- 50th percentile = average\n- Consistency is more important than the exact number\n- Tracking the curve over time matters most\n\n**Key measurements:**\n- **Weight-for-age**: Overall growth\n- **Height-for-age**: Linear growth\n- **Weight-for-height**: Nutritional status\n- **Head circumference**: Brain development (0-2 years)\n\n**What's normal:**\n- Staying within 2 percentile lines\n- Gradual, consistent growth\n- Temporary plateaus during illness\n\n**Red flags:**\n- Crossing multiple percentile lines downward\n- Flattening of growth curve\n- Significant deviations from established pattern\n\nCan you share what specific data you'd like help interpreting?",
      category: 'data'
    };
  }
  
  // Vaccination questions
  if (lowerMessage.includes('vaccination') || lowerMessage.includes('vaccine') || lowerMessage.includes('immunization')) {
    return {
      content: "Let me help with vaccination information for Kenya! 💉\n\n**Kenya Vaccination Schedule:**\n\n**At Birth:**\n- BCG (tuberculosis)\n- OPV-0 (polio)\n- Hepatitis B\n\n**6 weeks:**\n- OPV-1, DPT-Hib-Hep B-1\n- Pneumococcal-1, Rotavirus-1\n\n**10 weeks:**\n- OPV-2, DPT-Hib-Hep B-2\n- Pneumococcal-2, Rotavirus-2\n\n**14 weeks:**\n- OPV-3, DPT-Hib-Hep B-3\n- Pneumococcal-3, Rotavirus-3\n- IPV (Injectable Polio)\n\n**9 months:**\n- Measles-Rubella-1\n- Yellow Fever\n\n**18 months:**\n- Measles-Rubella-2\n\n**Side effects to expect:**\n- Mild fever, irritability\n- Swelling at injection site\n- Temporary loss of appetite\n\n**When to contact healthcare provider:**\n- High fever (>38.5°C)\n- Severe reaction\n- Unusual crying for hours\n\nKeep your vaccination card updated and bring it to all appointments!",
      category: 'child'
    };
  }
  
  // Kenyan food safety
  if (lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('nutrition') || lowerMessage.includes('kenya')) {
    return {
      content: "Great question about nutrition in Kenya! 🥬\n\n**Safe foods during pregnancy:**\n- **Grains:** Ugali, rice, whole wheat bread\n- **Proteins:** Well-cooked beans, eggs, chicken, fish (avoid raw/undercooked)\n- **Vegetables:** Sukuma wiki, spinach, carrots, sweet potatoes\n- **Fruits:** Bananas, oranges, mangoes, avocados (wash thoroughly)\n- **Dairy:** Pasteurized milk, yogurt\n\n**Foods to limit/avoid:**\n- Raw or undercooked meat/fish\n- Unpasteurized dairy products\n- Unwashed fruits and vegetables\n- Excessive coffee/tea\n- Alcohol\n\n**Local superfoods for pregnancy:**\n- **Sweet potatoes:** Rich in beta-carotene\n- **Groundnuts:** Protein and healthy fats\n- **Dark leafy greens:** Iron and folate\n- **Eggs:** Complete protein\n\n**Food safety tips:**\n- Boil drinking water if unsure of quality\n- Cook meat to proper temperatures\n- Wash hands frequently\n- Store food properly\n\n**Iron-rich foods important during pregnancy:**\n- Liver (well-cooked), red meat\n- Beans, lentils\n- Spinach, sukuma wiki\n\nWould you like meal planning suggestions for your trimester?",
      category: 'pregnancy'
    };
  }
  
  // Default helpful response
  return {
    content: "Thank you for your question! I'm here to help with maternal and child health information. 👩‍⚕️\n\n**I can assist with:**\n- Pregnancy care and symptoms\n- Child development and growth\n- Vaccination schedules\n- Nutrition guidance for Kenya\n- Interpreting health data\n- Emergency guidance\n\n**Please remember:**\n- This is general health information\n- Always consult your healthcare provider for medical decisions\n- For emergencies, call 999 immediately\n\n**Your current status:**\n- 28 weeks pregnant\n- Next checkup in 6 days\n- 1 child (Grace, 2 years old)\n\nWhat specific health topic would you like to discuss today?",
    category: 'general'
  };
};

export function HealthChat() {
  const deviceType = useDevice();

  if (deviceType === 'mobile') {
    return <MobileHealthChat />;
  } else if (deviceType === 'tablet') {
    return <TabletHealthChat />;
  } else {
    return <DesktopHealthChat />;
  }
}

function DesktopHealthChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: 'Welcome to MCH Health Chat! I\'m your AI health assistant, here to help with pregnancy, child development, and health questions. How can I assist you today?',
      timestamp: new Date(),
      category: 'general'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      category: 'general'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse.content,
        timestamp: new Date(),
        category: aiResponse.category,
        urgent: aiResponse.urgent
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: QuickQuestion) => {
    setInputMessage(question.text);
    inputRef.current?.focus();
  };

  const getCategoryColor = (category: Message['category']) => {
    switch (category) {
      case 'emergency': return 'text-red-600 bg-red-50 border-red-200';
      case 'pregnancy': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'child': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'data': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="h-full max-h-[calc(100vh-200px)] flex">
      {/* Sidebar with Quick Questions */}
      <div className="w-80 border-r border-border bg-muted/30">
        <div className="p-6 border-b border-border">
          <h3 className="font-semibold mb-2">Quick Questions</h3>
          <p className="text-sm text-muted-foreground">Common health topics to get you started</p>
        </div>
        
        <ScrollArea className="h-full p-4">
          <div className="space-y-3">
            {quickQuestions.map((question) => {
              const Icon = question.icon;
              return (
                <Button
                  key={question.id}
                  variant="ghost"
                  className="w-full justify-start p-4 h-auto text-left"
                  onClick={() => handleQuickQuestion(question)}
                >
                  <Icon size={18} className="mr-3 text-primary" />
                  <span className="text-sm">{question.text}</span>
                </Button>
              );
            })}
          </div>
          
          <Separator className="my-4" />
          
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-orange-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-orange-900 mb-1">Emergency Reminder</h4>
                  <p className="text-sm text-orange-800">
                    For immediate medical emergencies, always call 999 or visit your nearest health facility.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-6 border-b border-border bg-gradient-to-r from-cyan-50 to-blue-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h2 className="font-semibold">MCH Health Assistant</h2>
              <p className="text-sm text-muted-foreground">AI-powered maternal & child health support</p>
            </div>
            <div className="ml-auto">
              <Badge variant="secondary" className="bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-emerald-200">
                <Sparkles size={12} className="mr-1" />
                AI Powered
              </Badge>
            </div>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.type !== 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                      <Bot size={16} />
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`max-w-[70%] ${message.type === 'user' ? 'order-2' : ''}`}>
                  <div
                    className={`p-4 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : message.urgent
                        ? 'bg-red-50 border border-red-200 text-red-900'
                        : 'bg-muted'
                    }`}
                  >
                    <div className="prose prose-sm max-w-none">
                      {message.content.split('\n').map((line, index) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return <p key={index} className="font-semibold mb-2">{line.slice(2, -2)}</p>;
                        }
                        if (line.startsWith('- ')) {
                          return <li key={index} className="ml-4">{line.slice(2)}</li>;
                        }
                        return line ? <p key={index} className="mb-2">{line}</p> : <br key={index} />;
                      })}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted-foreground">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {message.category && (
                      <Badge variant="outline" className={`text-xs ${getCategoryColor(message.category)}`}>
                        {message.category}
                      </Badge>
                    )}
                    {message.urgent && (
                      <Badge variant="destructive" className="text-xs">
                        Urgent
                      </Badge>
                    )}
                  </div>
                </div>

                {message.type === 'user' && (
                  <Avatar className="h-8 w-8 order-3">
                    <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      <User size={16} />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                    <Bot size={16} />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-6 border-t border-border bg-background">
          <div className="flex gap-3">
            <Input
              ref={inputRef}
              placeholder="Ask about pregnancy, child health, vaccinations..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} disabled={!inputMessage.trim() || isTyping}>
              <Send size={16} />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            This AI assistant provides general health information. Always consult healthcare professionals for medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}

function TabletHealthChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: 'Welcome to MCH Health Chat! How can I help with your health questions today?',
      timestamp: new Date(),
      category: 'general'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      category: 'general'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setShowQuickQuestions(false);

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse.content,
        timestamp: new Date(),
        category: aiResponse.category,
        urgent: aiResponse.urgent
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto h-full max-h-[calc(100vh-200px)] flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <h2 className="font-semibold">Health Chat Assistant</h2>
          <p className="text-sm text-muted-foreground">Ask me anything about maternal & child health</p>
        </div>
      </div>

      {showQuickQuestions && (
        <div className="mb-6">
          <h3 className="font-medium mb-3">Quick Questions</h3>
          <div className="grid grid-cols-2 gap-2">
            {quickQuestions.slice(0, 4).map((question) => {
              const Icon = question.icon;
              return (
                <Button
                  key={question.id}
                  variant="outline"
                  className="justify-start p-3 h-auto text-left"
                  onClick={() => {
                    setInputMessage(question.text);
                    setShowQuickQuestions(false);
                  }}
                >
                  <Icon size={16} className="mr-2 text-primary" />
                  <span className="text-sm">{question.text}</span>
                </Button>
              );
            })}
          </div>
        </div>
      )}

      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type !== 'user' && (
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                    <Bot size={14} />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-[75%] ${message.type === 'user' ? 'order-2' : ''}`}>
                <div
                  className={`p-3 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : message.urgent
                      ? 'bg-red-50 border border-red-200 text-red-900'
                      : 'bg-muted'
                  }`}
                >
                  {message.content.split('\n').map((line, index) => 
                    line ? <p key={index} className="mb-1 last:mb-0">{line}</p> : <br key={index} />
                  )}
                </div>
                <span className="text-xs text-muted-foreground mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {message.type === 'user' && (
                <Avatar className="h-7 w-7 order-3">
                  <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    <User size={14} />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  <Bot size={14} />
                </AvatarFallback>
              </Avatar>
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="mt-4 space-y-2">
        <div className="flex gap-2">
          <Input
            placeholder="Ask about health, pregnancy, child care..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} disabled={!inputMessage.trim() || isTyping}>
            <Send size={16} />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          General health information only. Consult healthcare professionals for medical advice.
        </p>
      </div>
    </div>
  );
}

function MobileHealthChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: 'Hi! I\'m your health assistant. Ask me about pregnancy, child care, or health concerns.',
      timestamp: new Date(),
      category: 'general'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      category: 'general'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setShowQuickQuestions(false);

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse.content,
        timestamp: new Date(),
        category: aiResponse.category,
        urgent: aiResponse.urgent
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-full max-h-[calc(100vh-180px)] flex flex-col p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
          <Bot size={16} className="text-white" />
        </div>
        <div>
          <h2 className="font-medium">Health Assistant</h2>
          <p className="text-xs text-muted-foreground">AI-powered health support</p>
        </div>
        <Badge variant="secondary" className="ml-auto text-xs">
          AI
        </Badge>
      </div>

      {showQuickQuestions && (
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Quick Questions:</p>
          <div className="space-y-2">
            {quickQuestions.slice(0, 3).map((question) => {
              const Icon = question.icon;
              return (
                <Button
                  key={question.id}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start p-2 h-auto text-left"
                  onClick={() => {
                    setInputMessage(question.text);
                    setShowQuickQuestions(false);
                  }}
                >
                  <Icon size={14} className="mr-2 text-primary" />
                  <span className="text-xs">{question.text}</span>
                </Button>
              );
            })}
          </div>
        </div>
      )}

      <ScrollArea className="flex-1 -mx-1 px-1">
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-2 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type !== 'user' && (
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                    <Bot size={12} />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : ''}`}>
                <div
                  className={`p-2 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : message.urgent
                      ? 'bg-red-50 border border-red-200 text-red-900'
                      : 'bg-muted'
                  }`}
                >
                  {message.content.split('\n').slice(0, 5).map((line, index) => 
                    line ? <p key={index} className="mb-1 last:mb-0">{line}</p> : <br key={index} />
                  )}
                </div>
                <span className="text-xs text-muted-foreground mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {message.type === 'user' && (
                <Avatar className="h-6 w-6 order-3">
                  <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    <User size={12} />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  <Bot size={12} />
                </AvatarFallback>
              </Avatar>
              <div className="bg-muted p-2 rounded-lg">
                <div className="flex items-center gap-1">
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="mt-3 space-y-2">
        <div className="flex gap-2">
          <Input
            placeholder="Ask about health..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 text-sm"
            size="sm"
          />
          <Button size="sm" onClick={handleSendMessage} disabled={!inputMessage.trim() || isTyping}>
            <Send size={14} />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          For emergencies, call 999. This provides general health information only.
        </p>
      </div>
    </div>
  );
}