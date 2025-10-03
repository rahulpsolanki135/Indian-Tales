import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import VolunteerApplicationForm, { VolunteerApplicationData } from "./VolunteerApplicationForm";
import { VolunteerService } from "@/services/volunteerService";
import { Shield, CheckCircle, AlertCircle, Clock } from "lucide-react";

interface VolunteerApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VolunteerApplicationDialog = ({ open, onOpenChange }: VolunteerApplicationDialogProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState<'form' | 'success' | 'error'>('form');
  const { toast } = useToast();
  const { user } = useAuth();

  const handleSubmit = async (applicationData: VolunteerApplicationData) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to submit your volunteer application.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      await VolunteerService.submitApplication(applicationData);
      
      setApplicationStatus('success');
      
      toast({
        title: "🎉 Application Submitted Successfully!",
        description: "Thank you for your interest in becoming a heritage guardian. We'll review your application soon.",
      });

      // For demo purposes, auto-approve after 5 seconds
      setTimeout(async () => {
        try {
          await VolunteerService.simulateApprovalForDemo(user.id);
          toast({
            title: "🎊 Congratulations! You're now a Heritage Guardian!",
            description: "Welcome to our volunteer community! You now have access to volunteer features.",
          });
        } catch (error) {
          console.error('Demo approval error:', error);
        }
      }, 5000);

      // Auto-close after showing success message
      setTimeout(() => {
        onOpenChange(false);
        setApplicationStatus('form');
      }, 8000);

    } catch (error) {
      console.error('Application submission error:', error);
      setApplicationStatus('error');
      
      toast({
        title: "Application Error",
        description: error instanceof Error ? error.message : "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    onOpenChange(false);
    setApplicationStatus('form');
  };

  const handleClose = () => {
    onOpenChange(false);
    setApplicationStatus('form');
  };

  // Success state
  if (applicationStatus === 'success') {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-center justify-center">
              <div className="p-3 bg-green-500/20 rounded-full">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              Application Submitted Successfully!
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center space-y-6 py-8">
            <div className="max-w-md mx-auto">
              <p className="text-lg text-muted-foreground mb-4">
                Thank you for your interest in becoming a heritage guardian!
              </p>
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 justify-center text-primary">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">Application Under Review</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Our heritage team will review your application within 2-3 business days.
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                You'll be notified via email once your application has been reviewed. 
                In the meantime, feel free to continue exploring our heritage collection!
              </p>
            </div>
            
            <Button 
              onClick={handleClose}
              className="bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90"
            >
              Continue Exploring
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Error state
  if (applicationStatus === 'error') {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-center justify-center">
              <div className="p-3 bg-red-500/20 rounded-full">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              Application Error
            </DialogTitle>
          </DialogHeader>
          
          <div className="text-center space-y-6 py-8">
            <div className="max-w-md mx-auto">
              <p className="text-lg text-muted-foreground mb-4">
                We encountered an issue while submitting your application.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Please check your internet connection and try again. If the problem persists, 
                contact our support team.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                onClick={() => setApplicationStatus('form')}
                className="bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-500/90"
              >
                Try Again
              </Button>
              <Button 
                variant="outline"
                onClick={handleClose}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Form state
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Volunteer Application</DialogTitle>
        </DialogHeader>
        
        <div className="max-h-[90vh] overflow-y-auto">
          <VolunteerApplicationForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={isSubmitting}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VolunteerApplicationDialog;