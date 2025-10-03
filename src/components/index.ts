// Feature-based exports
export * from './layout';
export * from './auth';
export * from './heritage';
export * from './ar-vr';
export * from './gallery';
export * from './games';
export * from './testing';

// Import and re-export volunteer components individually
import CommunityEngagement from './volunteer/CommunityEngagement';
import EventsActivities from './volunteer/EventsActivities';
import GamificationDashboard from './volunteer/GamificationDashboard';
import HeritageSitesManagement from './volunteer/HeritageSitesManagement';
import LearningResources from './volunteer/LearningResources';
import MyContributions from './volunteer/MyContributions';
import VolunteerApplicationDialog from './volunteer/VolunteerApplicationDialog';
import VolunteerApplicationForm from './volunteer/VolunteerApplicationForm';
import VolunteerProfile from './volunteer/VolunteerProfile';

export {
  CommunityEngagement,
  EventsActivities,
  GamificationDashboard,
  HeritageSitesManagement,
  LearningResources,
  MyContributions,
  VolunteerApplicationDialog,
  VolunteerApplicationForm,
  VolunteerProfile
};

// Import and re-export UI components individually
import { Button, buttonVariants } from './ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge, badgeVariants } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { useToast, toast } from './ui/use-toast';
import { Toaster } from './ui/toaster';
import { TooltipProvider } from './ui/tooltip';

export {
  Button,
  buttonVariants,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  Label,
  Badge,
  badgeVariants,
  Avatar,
  AvatarImage,
  AvatarFallback,
  Progress,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  useToast,
  toast,
  Toaster,
  TooltipProvider
};