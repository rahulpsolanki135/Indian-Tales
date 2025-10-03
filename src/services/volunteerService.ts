import { supabase } from "@/integrations/supabase/client";
import { VolunteerApplicationData } from "@/components/volunteer/VolunteerApplicationForm";

export interface VolunteerApplication {
  id: string;
  user_id: string;
  motivation: string;
  experience: string;
  availability: string;
  specialization: string;
  languages: string[];
  previous_volunteer_work: string;
  cultural_knowledge: string;
  contact_number: string;
  emergency_contact: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
  reviewed_by?: string;
  review_notes?: string;
}

export class VolunteerService {
  /**
   * Submit a volunteer application
   * Simplified version using localStorage for demo purposes
   */
  static async submitApplication(applicationData: VolunteerApplicationData): Promise<VolunteerApplication> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('User must be authenticated to apply');
      }

      // Check if user is already a volunteer
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      if (profile?.role === 'volunteer') {
        throw new Error('You are already a volunteer');
      }

      // Check for existing application in localStorage
      const existingApp = localStorage.getItem(`volunteer_app_${user.id}`);
      if (existingApp) {
        const app = JSON.parse(existingApp);
        if (app.status === 'pending') {
          throw new Error('You already have a volunteer application pending review');
        }
      }

      // Create application object
      const application: VolunteerApplication = {
        id: crypto.randomUUID(),
        user_id: user.id,
        motivation: applicationData.motivation,
        experience: applicationData.experience,
        availability: applicationData.availability,
        specialization: applicationData.specialization,
        languages: applicationData.languages,
        previous_volunteer_work: applicationData.previousVolunteerWork,
        cultural_knowledge: applicationData.culturalKnowledge,
        contact_number: applicationData.contactNumber,
        emergency_contact: applicationData.emergencyContact,
        status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      // Store application in localStorage for demo
      localStorage.setItem(`volunteer_app_${user.id}`, JSON.stringify(application));

      return application;
    } catch (error) {
      console.error('Error submitting volunteer application:', error);
      throw error;
    }
  }

  /**
   * Get user's volunteer application status
   */
  static async getUserApplication(userId: string): Promise<VolunteerApplication | null> {
    try {
      const stored = localStorage.getItem(`volunteer_app_${userId}`);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error fetching volunteer application:', error);
      return null;
    }
  }

  /**
   * Check if user can apply to become volunteer
   */
  static async canUserApply(userId: string): Promise<{canApply: boolean, reason?: string}> {
    try {
      // Check user's current role
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', userId)
        .single();

      if (profile?.role === 'volunteer') {
        return { canApply: false, reason: 'You are already a volunteer' };
      }

      // Check for existing application
      const application = await this.getUserApplication(userId);
      if (application) {
        if (application.status === 'pending') {
          return { canApply: false, reason: 'Your application is currently under review' };
        }
        if (application.status === 'approved') {
          return { canApply: false, reason: 'Your application has been approved' };
        }
        // If rejected, user can apply again
      }

      return { canApply: true };
    } catch (error) {
      console.error('Error checking application eligibility:', error);
      return { canApply: true }; // Default to allowing application
    }
  }

  /**
   * Simulate role upgrade (for demo purposes)
   * In production, this would be handled by admin approval
   */
  static async simulateApprovalForDemo(userId: string): Promise<void> {
    try {
      // Update user role to volunteer
      const { error } = await supabase
        .from('profiles')
        .update({ 
          role: 'volunteer',
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (error) {
        throw new Error(`Failed to update user role: ${error.message}`);
      }

      // Update application status
      const application = await this.getUserApplication(userId);
      if (application) {
        application.status = 'approved';
        application.updated_at = new Date().toISOString();
        localStorage.setItem(`volunteer_app_${userId}`, JSON.stringify(application));
      }
    } catch (error) {
      console.error('Error simulating approval:', error);
      throw error;
    }
  }
}