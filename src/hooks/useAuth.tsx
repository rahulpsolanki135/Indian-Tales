import { useState, useEffect } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { SupabaseAuth, supabase } from '@/integrations/supabase';
import { Tables } from '@/integrations/supabase/types';

type UserRole = 'tourist' | 'volunteer';
type UserProfile = Tables<'profiles'>;

interface HeritageUser extends UserProfile {
  role: UserRole;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [userProfile, setUserProfile] = useState<HeritageUser | null>(null);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        // Fetch user profile and role when authenticated
        if (session?.user) {
          setTimeout(() => {
            fetchUserData(session.user.id);
          }, 0);
        } else {
          setUserRole(null);
          setUserProfile(null);
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchUserData(session.user.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserData = async (userId: string) => {
    try {
      // Fetch profile (using id instead of user_id as per our new schema)
      const profileResponse = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (!profileResponse.error && profileResponse.data) {
        // Use the role from the database, fallback to tourist if not set
        const dbRole = profileResponse.data.role;
        const role: UserRole = (dbRole === 'volunteer' || dbRole === 'tourist') ? dbRole : 'tourist';
        setUserRole(role);
        setUserProfile({ ...profileResponse.data, role });
      } else {
        // If no profile exists, create one with default role
        const { error: createError } = await supabase.from('profiles').insert({
          id: userId,
          role: 'tourist'
        });
        
        if (!createError) {
          setUserRole('tourist');
          setUserProfile({ id: userId, role: 'tourist' } as HeritageUser);
        }
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  const signOut = async () => {
    await SupabaseAuth.signOut();
    setUser(null);
    setSession(null);
    setUserRole(null);
    setUserProfile(null);
  };

  const refreshUserData = async () => {
    if (user) {
      await fetchUserData(user.id);
    }
  };

  const isTourist = () => userRole === 'tourist';
  const isVolunteer = () => userRole === 'volunteer';

  const hasRole = (role: UserRole) => userRole === role;

  return { 
    user, 
    session, 
    loading, 
    userRole, 
    userProfile,
    signOut,
    refreshUserData,
    isTourist,
    isVolunteer,
    hasRole
  };
};
