import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Footer } from '@/components/layout';
import { FileText, Users, Shield, AlertTriangle, Scale, Gavel, Mail, Phone, MapPin } from 'lucide-react';

const TermsOfService = () => {
  const lastUpdated = "October 4, 2025";

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <main className="container mx-auto px-4 py-8 mt-16">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">Terms of Service</h1>
          <p className="text-muted-foreground text-lg">
            Please read these terms carefully before using our heritage platform.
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
                <FileText className="h-5 w-5 text-primary" />
                Agreement to Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Welcome to Indians Tales. These Terms of Service ("Terms") govern your use of our digital 
                heritage platform located at [website URL] (the "Service") operated by Indians Tales ("us," "we," or "our").
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using our Service, you agree to be bound by these Terms. If you disagree 
                with any part of these terms, then you may not access the Service.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-amber-800 text-sm">
                  <strong>Important:</strong> These Terms constitute a legally binding agreement between 
                  you and Indians Tales. Please read them carefully.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Platform Description */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Platform Description
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Indians Tales is a digital platform dedicated to preserving, sharing, and celebrating 
                India's rich cultural heritage. Our platform provides:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Information about heritage sites, festivals, and cultural practices</li>
                <li>User accounts for tourists and heritage volunteers</li>
                <li>Interactive features including reviews, ratings, and contributions</li>
                <li>Educational content and cultural resources</li>
                <li>Community features for heritage preservation</li>
                <li>Marketplace for heritage-related products and services</li>
              </ul>
            </CardContent>
          </Card>

          {/* User Accounts */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" />
                User Accounts and Registration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Account Creation</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>You must provide accurate and complete information when creating an account</li>
                  <li>You are responsible for maintaining the security of your account credentials</li>
                  <li>You must be at least 18 years old to create an account</li>
                  <li>One person may not maintain more than one account</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Account Types</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li><strong>Tourist:</strong> Explore heritage sites, write reviews, and access content</li>
                  <li><strong>Volunteer:</strong> Contribute content, document heritage sites, and support the community</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Account Responsibilities</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Notify us immediately of any unauthorized use of your account</li>
                  <li>Log out of your account at the end of each session</li>
                  <li>Keep your contact information up to date</li>
                  <li>Use strong passwords and enable two-factor authentication when available</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Acceptable Use */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Acceptable Use Policy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                You agree to use our Service only for lawful purposes and in accordance with these Terms. 
                You agree not to:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Prohibited Content</h4>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Post false, misleading, or inaccurate information about heritage sites</li>
                    <li>Upload content that is offensive, discriminatory, or harmful</li>
                    <li>Share copyrighted material without proper authorization</li>
                    <li>Post spam, advertisements, or promotional content without permission</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Prohibited Activities</h4>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Attempt to gain unauthorized access to any part of the Service</li>
                    <li>Use automated tools to scrape or harvest data from the platform</li>
                    <li>Impersonate another person or entity</li>
                    <li>Interfere with or disrupt the Service or servers</li>
                    <li>Violate any applicable laws or regulations</li>
                  </ul>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800 text-sm">
                  <strong>Warning:</strong> Violation of these terms may result in account suspension 
                  or termination without notice.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Content and Intellectual Property */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-purple-600" />
                Content and Intellectual Property
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Your Content</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>You retain ownership of content you create and share on the platform</li>
                  <li>By sharing content, you grant us a license to display and distribute it on our platform</li>
                  <li>You are responsible for ensuring you have rights to share any content you upload</li>
                  <li>You may request removal of your content at any time</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Our Content</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>The platform design, features, and original content are owned by Indians Tales</li>
                  <li>You may not copy, modify, or redistribute our proprietary content</li>
                  <li>Educational content may be shared for non-commercial purposes with attribution</li>
                  <li>Heritage information is provided for educational and cultural preservation purposes</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Heritage Content</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Information about heritage sites, festivals, and cultural practices is shared for 
                  educational purposes. We strive for accuracy but cannot guarantee completeness of 
                  all cultural information.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Privacy and Data */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-indigo-600" />
                Privacy and Data Protection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Your privacy is important to us. Our collection and use of personal information is 
                governed by our Privacy Policy, which is incorporated into these Terms by reference.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>We collect only necessary information to provide our services</li>
                <li>Your data is protected using industry-standard security measures</li>
                <li>We do not sell your personal information to third parties</li>
                <li>You have rights regarding your personal data as outlined in our Privacy Policy</li>
              </ul>
              <p className="text-sm text-blue-600">
                Please review our <a href="/privacy-policy" className="underline hover:no-underline">Privacy Policy</a> for detailed information.
              </p>
            </CardContent>
          </Card>

          {/* Disclaimers */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                Disclaimers and Limitations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Service Availability</h4>
                <p className="text-muted-foreground leading-relaxed">
                  We strive to maintain continuous service availability but cannot guarantee uninterrupted 
                  access. The Service may be temporarily unavailable due to maintenance, updates, or 
                  technical issues.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Content Accuracy</h4>
                <p className="text-muted-foreground leading-relaxed">
                  While we endeavor to provide accurate information about heritage sites and cultural 
                  practices, we cannot guarantee the completeness or accuracy of all content. Users 
                  should verify important information independently.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Third-Party Content</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Our platform may contain links to third-party websites or content. We are not 
                  responsible for the content, privacy policies, or practices of external sites.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gavel className="h-5 w-5 text-red-600" />
                Account Termination
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Termination by You</h4>
                <p className="text-muted-foreground leading-relaxed">
                  You may terminate your account at any time by contacting us or using account 
                  deletion features in your profile settings. Upon termination, your access to 
                  the Service will cease immediately.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Termination by Us</h4>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to terminate or suspend your account immediately, without prior 
                  notice, if you violate these Terms or engage in prohibited activities.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Effect of Termination</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Your right to access and use the Service will cease</li>
                  <li>Your account data may be deleted after a reasonable period</li>
                  <li>Certain provisions of these Terms will survive termination</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-blue-600" />
                Governing Law and Jurisdiction
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India, 
                without regard to its conflict of law provisions. Any legal disputes arising from these 
                Terms or your use of the Service shall be resolved in the courts of [Your Jurisdiction], India.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">legal@indianstales.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="text-sm">+91 (XXX) XXX-XXXX</span>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span className="text-sm">Indians Tales Legal Department<br />
                    [Your Address]<br />
                    [City, State, ZIP Code]<br />
                    India
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card className="shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Changes to Terms of Service</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify or replace these Terms at any time. If a revision is 
                material, we will provide at least 30 days notice prior to any new terms taking effect. 
                What constitutes a material change will be determined at our sole discretion. By continuing 
                to access or use our Service after those revisions become effective, you agree to be bound 
                by the revised terms.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default TermsOfService;