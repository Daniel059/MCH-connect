import { ExternalLink, Phone, Mail, MapPin, Heart, Shield, Users, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { MCHLogo } from './MCHLogo';
import { useDevice } from './ui/use-device';

interface OrganizationLink {
  name: string;
  url: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
}

interface SupportContact {
  name: string;
  phone: string;
  type: 'emergency' | 'support' | 'info';
}

const healthOrganizations: OrganizationLink[] = [
  {
    name: 'Ministry of Health Kenya',
    url: 'https://www.health.go.ke',
    description: 'Official health ministry portal',
    icon: Shield
  },
  {
    name: 'World Health Organization',
    url: 'https://www.who.int/countries/ken',
    description: 'WHO Kenya country office',
    icon: Globe
  },
  {
    name: 'UNICEF Kenya',
    url: 'https://www.unicef.org/kenya',
    description: 'Child and maternal health programs',
    icon: Heart
  },
  {
    name: 'Kenya Medical Association',
    url: 'https://www.kma.co.ke',
    description: 'Professional medical association',
    icon: Users
  }
];

const supportGroups: OrganizationLink[] = [
  {
    name: 'Family Health Options Kenya',
    url: 'https://www.fhok.org',
    description: 'Reproductive health services',
    icon: Heart
  },
  {
    name: 'Kenya Obstetrical Society',
    url: 'https://www.kogs.co.ke',
    description: 'Maternal health specialists',
    icon: Shield
  },
  {
    name: 'Mama Na Dada Initiative',
    url: '#',
    description: 'Mother and child support network',
    icon: Users
  },
  {
    name: 'Kenyan Midwives Association',
    url: '#',
    description: 'Professional midwifery support',
    icon: Heart
  }
];

const emergencyContacts: SupportContact[] = [
  { name: 'National Emergency', phone: '999', type: 'emergency' },
  { name: 'Ambulance Service', phone: '199', type: 'emergency' },
  { name: 'Health Hotline', phone: '719', type: 'support' },
  { name: 'Maternal Health Line', phone: '15555', type: 'support' }
];

export function Footer() {
  const deviceType = useDevice();

  if (deviceType === 'mobile') {
    return <MobileFooter />;
  } else if (deviceType === 'tablet') {
    return <TabletFooter />;
  } else {
    return <DesktopFooter />;
  }
}

function DesktopFooter() {
  return (
    <footer className="bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-t border-cyan-200/50 mt-auto">
      {/* Subtle neon top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-9">
        {/* Main Footer Content */}
        <div className="grid grid-cols-12 gap-6">
          {/* Brand Section */}
          <div className="col-span-3">
            <div className="flex items-center gap-3 mb-4">
              <MCHLogo size="md" />
              <div>
                <h3 className="font-bold text-lg text-slate-800">MCH Connect</h3>
                <p className="text-sm text-slate-600">Maternal & Child Health</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Empowering mothers and families in rural Kenya with access to quality healthcare 
              information and community support.
            </p>
            
            {/* Light neon contact info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="p-1.5 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg border border-cyan-200/50">
                  <Mail size={12} className="text-cyan-600" />
                </div>
                <span className="text-slate-700">support@mchconnect.ke</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="p-1.5 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg border border-green-200/50">
                  <MapPin size={12} className="text-green-600" />
                </div>
                <span className="text-slate-700">Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Health Organizations */}
          <div className="col-span-3">
            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Shield size={16} className="text-blue-600" />
              Health Organizations
            </h4>
            <div className="space-y-2">
              {healthOrganizations.map((org) => {
                const Icon = org.icon;
                return (
                  <a
                    key={org.name}
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 border border-transparent hover:border-cyan-200/50 transition-all duration-300 group"
                  >
                    <div className="p-1 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-md border border-blue-200/50 group-hover:from-blue-200 group-hover:to-cyan-200 transition-all duration-300">
                      <Icon size={12} className="text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-slate-800 group-hover:text-blue-700 flex items-center gap-1">
                        {org.name}
                        <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                      <p className="text-xs text-slate-600">{org.description}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Support Groups */}
          <div className="col-span-3">
            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Users size={16} className="text-purple-600" />
              Support Networks
            </h4>
            <div className="space-y-2">
              {supportGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <a
                    key={group.name}
                    href={group.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 border border-transparent hover:border-purple-200/50 transition-all duration-300 group"
                  >
                    <div className="p-1 bg-gradient-to-r from-purple-100 to-pink-100 rounded-md border border-purple-200/50 group-hover:from-purple-200 group-hover:to-pink-200 transition-all duration-300">
                      <Icon size={12} className="text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-slate-800 group-hover:text-purple-700 flex items-center gap-1">
                        {group.name}
                        <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                      <p className="text-xs text-slate-600">{group.description}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="col-span-3">
            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Phone size={16} className="text-red-600" />
              Emergency Contacts
            </h4>
            <div className="space-y-2">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.name}
                  className={`p-2 rounded-lg border transition-all duration-300 ${
                    contact.type === 'emergency'
                      ? 'bg-gradient-to-r from-red-50 to-pink-50 border-red-200/50 hover:from-red-100 hover:to-pink-100'
                      : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200/50 hover:from-green-100 hover:to-emerald-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm text-slate-800">{contact.name}</p>
                      <p className="text-xs text-slate-600">24/7 Available</p>
                    </div>
                    <Button
                      size="sm"
                      variant={contact.type === 'emergency' ? 'destructive' : 'outline'}
                      className="h-7 px-2 text-xs font-bold"
                    >
                      {contact.phone}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-5 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />

        {/* Bottom Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <p className="text-sm text-slate-600">
              © 2024 MCH Connect. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="text-sm text-slate-600 hover:text-cyan-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-slate-600 hover:text-cyan-600 transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-slate-600 hover:text-cyan-600 transition-colors">Contact Us</a>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Heart size={12} className="text-red-500" />
            <span>Made for mothers in Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function TabletFooter() {
  return (
    <footer className="bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-t border-cyan-200/50 mt-auto">
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"></div>
      
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Main Content */}
        <div className="grid grid-cols-2 gap-6 mb-5">
          {/* Brand and Organizations */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MCHLogo size="sm" />
              <div>
                <h3 className="font-bold text-slate-800">MCH Connect</h3>
                <p className="text-sm text-slate-600">Maternal & Child Health</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <h4 className="font-semibold text-slate-800 mb-2 text-sm">Health Organizations</h4>
                <div className="space-y-1">
                  {healthOrganizations.slice(0, 2).map((org) => (
                    <a
                      key={org.name}
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-1.5 rounded-lg hover:bg-cyan-50 border border-transparent hover:border-cyan-200/50 transition-all duration-300 group"
                    >
                      <p className="font-medium text-sm text-slate-800 group-hover:text-blue-700 flex items-center gap-1">
                        {org.name}
                        <ExternalLink size={9} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                    </a>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-2 text-sm">Support Groups</h4>
                <div className="space-y-1">
                  {supportGroups.slice(0, 2).map((group) => (
                    <a
                      key={group.name}
                      href={group.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-1.5 rounded-lg hover:bg-purple-50 border border-transparent hover:border-purple-200/50 transition-all duration-300 group"
                    >
                      <p className="font-medium text-sm text-slate-800 group-hover:text-purple-700 flex items-center gap-1">
                        {group.name}
                        <ExternalLink size={9} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <Phone size={14} className="text-red-600" />
              Emergency Contacts
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.name}
                  className={`p-2 rounded-lg border text-center ${
                    contact.type === 'emergency'
                      ? 'bg-gradient-to-r from-red-50 to-pink-50 border-red-200/50'
                      : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200/50'
                  }`}
                >
                  <p className="font-medium text-sm text-slate-800">{contact.name}</p>
                  <Button
                    size="sm"
                    variant={contact.type === 'emergency' ? 'destructive' : 'outline'}
                    className="h-6 px-2 text-xs font-bold mt-1"
                  >
                    {contact.phone}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="mb-4 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-slate-600">© 2024 MCH Connect. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Heart size={11} className="text-red-500" />
            <span>Made for mothers in Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function MobileFooter() {
  return (
    <footer className="bg-gradient-to-r from-slate-50 via-blue-50 to-purple-50 border-t border-cyan-200/50 mt-auto">
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"></div>
      
      <div className="px-3 py-4">
        {/* Brand */}
        <div className="flex items-center gap-2 mb-4">
          <MCHLogo size="sm" />
          <div>
            <h3 className="font-bold text-slate-800">MCH Connect</h3>
            <p className="text-sm text-slate-600">Maternal & Child Health</p>
          </div>
        </div>

        {/* Quick Emergency */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <Button variant="destructive" size="sm" className="h-8 font-bold">
            <Phone size={12} className="mr-1" />
            Emergency: 999
          </Button>
          <Button variant="outline" size="sm" className="h-8 font-medium">
            <Phone size={12} className="mr-1" />
            Health: 719
          </Button>
        </div>

        {/* Key Links */}
        <div className="space-y-2 mb-4">
          <h4 className="font-semibold text-slate-800 text-sm">Key Resources</h4>
          <div className="space-y-1">
            {healthOrganizations.slice(0, 2).map((org) => (
              <a
                key={org.name}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded-lg bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200/50 hover:from-cyan-100 hover:to-blue-100 transition-all duration-300"
              >
                <span className="font-medium text-sm text-slate-800">{org.name}</span>
                <ExternalLink size={12} className="text-cyan-600" />
              </a>
            ))}
          </div>
        </div>

        <Separator className="mb-3 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />

        {/* Bottom */}
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">© 2024 MCH Connect. All rights reserved.</p>
          <div className="flex items-center justify-center gap-1 text-xs text-slate-600">
            <Heart size={10} className="text-red-500" />
            <span>Made for mothers in Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
}