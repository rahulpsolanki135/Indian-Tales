import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Shield, Heart, Users, Globe, CheckCircle } from "lucide-react";

interface VolunteerApplicationFormProps {
  onSubmit: (applicationData: VolunteerApplicationData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export interface VolunteerApplicationData {
  motivation: string;
  experience: string;
  availability: string;
  specialization: string;
  languages: string[];
  previousVolunteerWork: string;
  culturalKnowledge: string;
  contactNumber: string;
  emergencyContact: string;
  termsAccepted: boolean;
}

const VolunteerApplicationForm = ({ onSubmit, onCancel, isSubmitting = false }: VolunteerApplicationFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<VolunteerApplicationData>({
    motivation: "",
    experience: "",
    availability: "",
    specialization: "",
    languages: [],
    previousVolunteerWork: "",
    culturalKnowledge: "",
    contactNumber: "",
    emergencyContact: "",
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const availabilityOptions = [
    "Weekends Only",
    "Weekdays Only", 
    "Flexible Schedule",
    "Full-time Availability",
    "Part-time (Morning)",
    "Part-time (Evening)"
  ];

  const specializationOptions = [
    "Tour Guide",
    "Cultural Educator", 
    "Event Coordinator",
    "Photography Assistant",
    "Language Interpreter",
    "Heritage Research",
    "Community Outreach",
    "Digital Content Creation"
  ];

  const languageOptions = [
    "Hindi", "English", "Bengali", "Telugu", "Marathi", "Tamil", "Gujarati", 
    "Urdu", "Kannada", "Odia", "Punjabi", "Malayalam", "Assamese", "Nepali"
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.motivation.trim() || formData.motivation.length < 50) {
      newErrors.motivation = "Please provide at least 50 characters explaining your motivation";
    }

    if (!formData.experience.trim()) {
      newErrors.experience = "Please describe your relevant experience";
    }

    if (!formData.availability) {
      newErrors.availability = "Please select your availability";
    }

    if (!formData.specialization) {
      newErrors.specialization = "Please select your area of specialization";
    }

    if (formData.languages.length === 0) {
      newErrors.languages = "Please select at least one language you can speak";
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    }

    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = "Emergency contact is required";
    }

    if (!formData.termsAccepted) {
      toast({
        title: "Terms and Conditions",
        description: "Please accept the volunteer terms and conditions to continue.",
        variant: "destructive",
      });
      return false;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      toast({
        title: "Application Error",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleLanguageToggle = (language: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter(l => l !== language)
        : [...prev.languages, language]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card className="border-primary/20 shadow-lg">
        <CardHeader className="text-center pb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <div className="w-12 h-1 bg-gradient-to-r from-primary to-blue-500 rounded-full"></div>
            <div className="p-3 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-full">
              <Heart className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
            Become a Heritage Guardian
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our community of dedicated volunteers helping preserve and share India's rich cultural heritage. 
            Your application will be reviewed by our heritage team.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Motivation Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">Your Motivation</h3>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="motivation" className="text-sm font-medium">
                  Why do you want to become a heritage volunteer? *
                </Label>
                <Textarea
                  id="motivation"
                  placeholder="Share your passion for Indian culture and heritage. What drives you to volunteer? (Minimum 50 characters)"
                  value={formData.motivation}
                  onChange={(e) => setFormData(prev => ({ ...prev, motivation: e.target.value }))}
                  className={`min-h-32 ${errors.motivation ? 'border-destructive' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.motivation && (
                  <p className="text-sm text-destructive">{errors.motivation}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  {formData.motivation.length}/500 characters
                </p>
              </div>
            </div>

            {/* Experience & Skills Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">Experience & Skills</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-sm font-medium">
                    Relevant Experience *
                  </Label>
                  <Textarea
                    id="experience"
                    placeholder="Describe your background in tourism, education, cultural activities, or related fields..."
                    value={formData.experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                    className={`min-h-24 ${errors.experience ? 'border-destructive' : ''}`}
                    disabled={isSubmitting}
                  />
                  {errors.experience && (
                    <p className="text-sm text-destructive">{errors.experience}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="culturalKnowledge" className="text-sm font-medium">
                    Cultural Knowledge
                  </Label>
                  <Textarea
                    id="culturalKnowledge"
                    placeholder="Share your knowledge of Indian history, traditions, festivals, or regional cultures..."
                    value={formData.culturalKnowledge}
                    onChange={(e) => setFormData(prev => ({ ...prev, culturalKnowledge: e.target.value }))}
                    className="min-h-24"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousVolunteerWork" className="text-sm font-medium">
                  Previous Volunteer Work
                </Label>
                <Textarea
                  id="previousVolunteerWork"
                  placeholder="Tell us about any previous volunteer experiences you've had..."
                  value={formData.previousVolunteerWork}
                  onChange={(e) => setFormData(prev => ({ ...prev, previousVolunteerWork: e.target.value }))}
                  className="min-h-20"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Availability & Specialization */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">Availability & Specialization</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Availability *</Label>
                  <Select
                    value={formData.availability}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, availability: value }))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className={errors.availability ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select your availability" />
                    </SelectTrigger>
                    <SelectContent>
                      {availabilityOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.availability && (
                    <p className="text-sm text-destructive">{errors.availability}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Area of Specialization *</Label>
                  <Select
                    value={formData.specialization}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, specialization: value }))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className={errors.specialization ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Choose your specialization" />
                    </SelectTrigger>
                    <SelectContent>
                      {specializationOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.specialization && (
                    <p className="text-sm text-destructive">{errors.specialization}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Languages Section */}
            <div className="space-y-4">
              <Label className="text-sm font-medium">Languages You Can Speak *</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {languageOptions.map((language) => (
                  <Badge
                    key={language}
                    variant={formData.languages.includes(language) ? "default" : "outline"}
                    className={`cursor-pointer text-center justify-center py-2 transition-all duration-200 ${
                      formData.languages.includes(language)
                        ? 'bg-primary hover:bg-primary/90'
                        : 'hover:bg-primary/10 hover:border-primary/50'
                    }`}
                    onClick={() => !isSubmitting && handleLanguageToggle(language)}
                  >
                    {formData.languages.includes(language) && (
                      <CheckCircle className="w-3 h-3 mr-1" />
                    )}
                    {language}
                  </Badge>
                ))}
              </div>
              {errors.languages && (
                <p className="text-sm text-destructive">{errors.languages}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Selected: {formData.languages.length} languages
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Contact Information</h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactNumber" className="text-sm font-medium">
                    Contact Number *
                  </Label>
                  <Input
                    id="contactNumber"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.contactNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactNumber: e.target.value }))}
                    className={errors.contactNumber ? 'border-destructive' : ''}
                    disabled={isSubmitting}
                  />
                  {errors.contactNumber && (
                    <p className="text-sm text-destructive">{errors.contactNumber}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergencyContact" className="text-sm font-medium">
                    Emergency Contact *
                  </Label>
                  <Input
                    id="emergencyContact"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                    className={errors.emergencyContact ? 'border-destructive' : ''}
                    disabled={isSubmitting}
                  />
                  {errors.emergencyContact && (
                    <p className="text-sm text-destructive">{errors.emergencyContact}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-muted/50 p-4 rounded-lg border">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.termsAccepted}
                  onChange={(e) => setFormData(prev => ({ ...prev, termsAccepted: e.target.checked }))}
                  className="mt-1"
                  disabled={isSubmitting}
                />
                <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                  I agree to the volunteer terms and conditions, including:
                  <ul className="mt-2 ml-4 space-y-1 text-xs text-muted-foreground list-disc">
                    <li>Commitment to respectful and professional conduct</li>
                    <li>Accurate representation of cultural and historical information</li>
                    <li>Participation in required training sessions</li>
                    <li>Regular communication with the heritage team</li>
                  </ul>
                </Label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90 shadow-lg hover:shadow-xl transition-all duration-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Submit Application
                  </>
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isSubmitting}
                className="flex-1 sm:flex-initial"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default VolunteerApplicationForm;