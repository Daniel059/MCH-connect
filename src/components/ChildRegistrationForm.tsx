import { useState } from 'react';
import { Calendar, User, Ruler, Scale, Shield, Heart, AlertCircle, Save, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface ChildFormData {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  gender: 'male' | 'female';
  weight: string;
  height: string;
  headCircumference: string;
  bloodType: string;
  birthComplications: string;
  allergies: string[];
  deliveryMethod: 'vaginal' | 'caesarean';
  gestationWeeks: string;
  apgarScore: string;
  pediatrician: string;
  hospitalOfBirth: string;
  birthCertificateNumber: string;
  notes: string;
}

interface ChildRegistrationFormProps {
  onSubmit: (data: ChildFormData) => void;
  onCancel: () => void;
}

const commonAllergies = [
  'Milk/Dairy',
  'Eggs',
  'Peanuts',
  'Tree Nuts',
  'Fish',
  'Shellfish',
  'Soy',
  'Wheat',
  'None Known'
];

const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

export function ChildRegistrationForm({ onSubmit, onCancel }: ChildRegistrationFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ChildFormData>({
    name: '',
    dateOfBirth: '',
    timeOfBirth: '',
    gender: 'male',
    weight: '',
    height: '',
    headCircumference: '',
    bloodType: '',
    birthComplications: '',
    allergies: [],
    deliveryMethod: 'vaginal',
    gestationWeeks: '',
    apgarScore: '',
    pediatrician: '',
    hospitalOfBirth: '',
    birthCertificateNumber: '',
    notes: ''
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (field: keyof ChildFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAllergyChange = (allergy: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      allergies: checked 
        ? [...prev.allergies, allergy]
        : prev.allergies.filter(a => a !== allergy)
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.dateOfBirth && formData.gender;
      case 2:
        return formData.weight && formData.height;
      case 3:
        return formData.deliveryMethod && formData.hospitalOfBirth;
      case 4:
        return true; // Optional step
      default:
        return false;
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Step {currentStep} of {totalSteps}</span>
            <Badge variant="outline" className="text-xs">
              {currentStep === 1 && 'Basic Info'}
              {currentStep === 2 && 'Measurements'}
              {currentStep === 3 && 'Birth Details'}
              {currentStep === 4 && 'Additional Info'}
            </Badge>
          </div>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      {/* Step Content */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User size={20} />
              Basic Information
            </CardTitle>
            <CardDescription>
              Let's start with your child's basic information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="Enter your child's full name"
                value={formData.name}
                onChange={(e) => updateFormData('name', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeOfBirth">Time of Birth</Label>
                <Input
                  id="timeOfBirth"
                  type="time"
                  value={formData.timeOfBirth}
                  onChange={(e) => updateFormData('timeOfBirth', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Gender *</Label>
              <RadioGroup
                value={formData.gender}
                onValueChange={(value) => updateFormData('gender', value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ruler size={20} />
              Birth Measurements
            </CardTitle>
            <CardDescription>
              Record your child's measurements at birth
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-2">
                  <Scale size={14} />
                  Birth Weight *
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="weight"
                    placeholder="3.5"
                    value={formData.weight}
                    onChange={(e) => updateFormData('weight', e.target.value)}
                  />
                  <span className="flex items-center px-3 text-sm bg-muted rounded-md">kg</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="height" className="flex items-center gap-2">
                  <Ruler size={14} />
                  Birth Length *
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="height"
                    placeholder="50"
                    value={formData.height}
                    onChange={(e) => updateFormData('height', e.target.value)}
                  />
                  <span className="flex items-center px-3 text-sm bg-muted rounded-md">cm</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="headCircumference">Head Circumference</Label>
              <div className="flex gap-2">
                <Input
                  id="headCircumference"
                  placeholder="34"
                  value={formData.headCircumference}
                  onChange={(e) => updateFormData('headCircumference', e.target.value)}
                />
                <span className="flex items-center px-3 text-sm bg-muted rounded-md">cm</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bloodType" className="flex items-center gap-2">
                <Shield size={14} />
                Blood Type
              </Label>
              <Select value={formData.bloodType} onValueChange={(value) => updateFormData('bloodType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  {bloodTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="apgarScore">APGAR Score (if known)</Label>
              <Input
                id="apgarScore"
                placeholder="e.g., 9/10"
                value={formData.apgarScore}
                onChange={(e) => updateFormData('apgarScore', e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                APGAR score measures your baby's condition at birth (0-10 scale)
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Birth Details
            </CardTitle>
            <CardDescription>
              Information about the delivery and birth location
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Label>Delivery Method *</Label>
              <RadioGroup
                value={formData.deliveryMethod}
                onValueChange={(value) => updateFormData('deliveryMethod', value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="vaginal" id="vaginal" />
                  <Label htmlFor="vaginal">Vaginal Delivery</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="caesarean" id="caesarean" />
                  <Label htmlFor="caesarean">Caesarean Section (C-Section)</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hospitalOfBirth">Hospital/Clinic of Birth *</Label>
              <Input
                id="hospitalOfBirth"
                placeholder="Name of hospital or health facility"
                value={formData.hospitalOfBirth}
                onChange={(e) => updateFormData('hospitalOfBirth', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gestationWeeks">Gestation Period</Label>
              <div className="flex gap-2">
                <Input
                  id="gestationWeeks"
                  placeholder="40"
                  value={formData.gestationWeeks}
                  onChange={(e) => updateFormData('gestationWeeks', e.target.value)}
                />
                <span className="flex items-center px-3 text-sm bg-muted rounded-md">weeks</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pediatrician">Assigned Pediatrician</Label>
              <Input
                id="pediatrician"
                placeholder="Dr. Name or clinic name"
                value={formData.pediatrician}
                onChange={(e) => updateFormData('pediatrician', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="birthCertificateNumber">Birth Certificate Number</Label>
              <Input
                id="birthCertificateNumber"
                placeholder="Enter certificate number (if available)"
                value={formData.birthCertificateNumber}
                onChange={(e) => updateFormData('birthCertificateNumber', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="birthComplications">Birth Complications (if any)</Label>
              <Textarea
                id="birthComplications"
                placeholder="Describe any complications during delivery..."
                value={formData.birthComplications}
                onChange={(e) => updateFormData('birthComplications', e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart size={20} />
              Health & Additional Information
            </CardTitle>
            <CardDescription>
              Optional information to help track your child's health
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <AlertCircle size={14} />
                Known Allergies
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {commonAllergies.map((allergy) => (
                  <div key={allergy} className="flex items-center space-x-2">
                    <Checkbox
                      id={allergy}
                      checked={formData.allergies.includes(allergy)}
                      onCheckedChange={(checked) => handleAllergyChange(allergy, !!checked)}
                    />
                    <Label htmlFor={allergy} className="text-sm">{allergy}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any additional information about your child's health, feeding preferences, or other important details..."
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                rows={4}
              />
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <Heart size={20} className="text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Health Tracking</h4>
                  <p className="text-sm text-blue-800">
                    This information will help us provide personalized health recommendations and track your child's development milestones.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Separator />

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onCancel}
            className="gap-2"
          >
            <X size={16} />
            Cancel
          </Button>
          {currentStep > 1 && (
            <Button
              variant="outline"
              onClick={handlePrevious}
            >
              Previous
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          {currentStep < totalSteps ? (
            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="gap-2"
              disabled={!isStepValid()}
            >
              <Save size={16} />
              Register Child
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}