import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Footer } from '@/components/layout';
import { Shield, Eye, Cookie, Users, Lock, Mail, Phone, MapPin } from 'lucide-react';

const PrivacyPolicy = () => {
  const lastUpdated = "October 4, 2025";

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <main className="container mx-auto px-4 py-8 mt-16">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground text-lg">
            Your privacy is important to us. Learn how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Last updated: {lastUpdated}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Introduction */}
          <Card className="border-2 border-primary/20 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Introduction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to Indians Tales ("we," "our," or "us"). This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you visit our digital heritage platform. 
                Please read this privacy policy carefully. If you do not agree with the terms of this privacy 
                policy, please do not access the site.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to protecting your privacy and ensuring the security of your personal information 
                while you explore India's rich cultural heritage with us.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-600" />
                Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Personal Information</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Name and email address when you create an account</li>
                  <li>Profile information including location, interests, and specializations</li>
                  <li>Heritage site reviews, ratings, and contributions</li>
                  <li>Photos and media you share on the platform</li>
                  <li>Communication preferences and settings</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Automatically Collected Information</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>IP address, browser type, and device information</li>
                  <li>Usage data including pages visited and time spent</li>
                  <li>Location data (with your permission) for heritage site recommendations</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Your Information */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Provide and maintain our heritage exploration platform</li>
                <li>Create and manage your user account</li>
                <li>Personalize your experience with heritage site recommendations</li>
                <li>Enable community features like reviews and heritage contributions</li>
                <li>Send important updates about platform features and heritage sites</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Improve our services through analytics and user feedback</li>
                <li>Comply with legal obligations and protect against fraud</li>
              </ul>
            </CardContent>
          </Card>

          {/* Cookies and Tracking */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cookie className="h-5 w-5 text-orange-600" />
                Cookies and Tracking Technologies
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We use cookies and similar tracking technologies to enhance your browsing experience, 
                analyze site traffic, and personalize content. Cookies help us remember your preferences 
                and provide features like staying logged in.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Types of Cookies We Use:</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
                  <li><strong>Performance Cookies:</strong> Help us analyze how visitors use our site</li>
                  <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                  <li><strong>Targeting Cookies:</strong> Provide personalized heritage recommendations</li>
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                You can control cookies through your browser settings, but disabling cookies may affect 
                the functionality of our platform.
              </p>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-red-600" />
                Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational security measures to protect your 
                personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication mechanisms</li>
                <li>Secure hosting infrastructure with reliable providers</li>
                <li>Regular data backups and disaster recovery procedures</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                However, no method of transmission over the internet or electronic storage is 100% secure. 
                While we strive to protect your personal information, we cannot guarantee absolute security.
              </p>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" />
                Your Rights and Choices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You have certain rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Access:</strong> Request copies of your personal data</li>
                <li><strong>Rectification:</strong> Request correction of inaccurate information</li>
                <li><strong>Erasure:</strong> Request deletion of your personal data</li>
                <li><strong>Portability:</strong> Request transfer of your data to another service</li>
                <li><strong>Objection:</strong> Object to processing of your personal data</li>
                <li><strong>Restriction:</strong> Request restriction of processing</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent at any time</li>
              </ul>
            </CardContent>
          </Card>

          {/* Third-Party Services */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-indigo-600" />
                Third-Party Services
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Our platform may integrate with third-party services to enhance functionality:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Authentication:</strong> Supabase for secure user authentication</li>
                <li><strong>Analytics:</strong> To understand usage patterns and improve our service</li>
                <li><strong>Maps:</strong> For location-based heritage site features</li>
                <li><strong>Payment Processing:</strong> For marketplace transactions (if applicable)</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                These third-party services have their own privacy policies. We encourage you to review 
                their policies to understand how they collect and use your information.
              </p>
            </CardContent>
          </Card>

          {/* Children's Privacy */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-pink-600" />
                Children's Privacy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Our platform is designed for general audiences and is not directed to children under 13. 
                We do not knowingly collect personal information from children under 13. If we become 
                aware that we have collected personal information from a child under 13, we will take 
                steps to delete such information promptly.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">privacy@indianstales.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm">+91 (XXX) XXX-XXXX</span>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span className="text-sm">Indians Tales Privacy Team<br />
                    [Your Address]<br />
                    [City, State, ZIP Code]<br />
                    India
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                We will respond to privacy-related inquiries within 30 days.
              </p>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices 
                or applicable laws. We will notify you of any material changes by posting the new Privacy 
                Policy on this page and updating the "Last updated" date. We encourage you to review this 
                Privacy Policy periodically to stay informed about how we protect your information.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;