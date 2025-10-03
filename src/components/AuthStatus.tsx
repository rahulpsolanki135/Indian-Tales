import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Shield, Calendar } from 'lucide-react';

const AuthStatus = () => {
  const { user, userRole, userProfile, loading } = useAuth();

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <Card className="m-4 max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Authentication Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <strong>Logged in:</strong> {user ? 'Yes' : 'No'}
        </div>
        
        {user && (
          <>
            <div>
              <strong>Email:</strong> {user.email}
            </div>
            
            <div className="flex items-center gap-2">
              <strong>Role:</strong>
              <Badge variant={userRole === 'volunteer' ? 'default' : 'secondary'}>
                {userRole === 'volunteer' ? (
                  <>
                    <Shield className="h-3 w-3 mr-1" />
                    Heritage Guardian
                  </>
                ) : (
                  <>
                    <Calendar className="h-3 w-3 mr-1" />
                    Heritage Explorer
                  </>
                )}
              </Badge>
            </div>
            
            {userProfile && (
              <>
                <div>
                  <strong>Full Name:</strong> {userProfile.full_name || 'Not set'}
                </div>
                
                <div>
                  <strong>Location:</strong> {userProfile.location || 'Not set'}
                </div>
                
                <div>
                  <strong>Bio:</strong> {userProfile.bio || 'Not set'}
                </div>
                
                <div>
                  <strong>Profile Role Field:</strong> {userProfile.role || 'Not set'}
                </div>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AuthStatus;