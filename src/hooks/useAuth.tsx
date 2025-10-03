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
        console.log('Auth state change:', event, session ? 'Session exists' : 'No session');
        setSession(session);
        setUser(session?.user ?? null);
        
        // Fetch user profile and role when authenticated
        if (session?.user) {
          fetchUserData(session.user.id);
        } else {
          setUserRole(null);
          setUserProfile(null);
          setLoading(false);
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('Initial session check:', session ? 'Session exists' : 'No session');
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchUserData(session.user.id);
      } else {
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserData = async (userId: string) => {
    try {
      setLoading(true);
      console.log('fetchUserData: Starting for userId:', userId);
      
      // Fetch profile (using id instead of user_id as per our new schema)
      const profileResponse = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      console.log('fetchUserData: Profile response:', profileResponse);

      if (!profileResponse.error && profileResponse.data) {
        // Use the role from the database, fallback to tourist if not set
        const dbRole = profileResponse.data.role;
        const role: UserRole = (dbRole === 'volunteer' || dbRole === 'tourist') ? dbRole : 'tourist';
        console.log('fetchUserData: Setting role:', role);
        setUserRole(role);
        setUserProfile({ ...profileResponse.data, role });
      } else {
        console.log('fetchUserData: No profile found, creating new one');
        // If no profile exists, create one with default role
        const { error: createError } = await supabase.from('profiles').insert({
          id: userId,
          role: 'tourist'
        });
        
        if (!createError) {
          console.log('fetchUserData: Created new profile with tourist role');
          setUserRole('tourist');
          setUserProfile({ id: userId, role: 'tourist' } as HeritageUser);
        } else {
          console.error('fetchUserData: Error creating profile:', createError);
        }
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
    } finally {
      setLoading(false);
      console.log('fetchUserData: Completed, loading set to false');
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
