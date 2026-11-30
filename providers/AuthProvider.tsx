import { setLanguage as setAppLanguage } from '@/lib/i18n';
import { supabase } from '@/lib/Supabase';
import { Country, Language, Measurement, Profile } from '@/lib/types';
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

type AuthContextValue = {
  user: User | null;
  accessToken: string | null;
  plan: string | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  measurement: Measurement;
  country: Country | null;
  language: Language | null;
  name: string | null;
  cityOrTown: string | null;
  cityOrTownId: string | null;
  /** Re-fetches the signed-in user's profile row (call after writing prefs). */
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [plan, setPlan] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [measurement, setMeasurement] = useState<Measurement>('us');
  const [country, setCountry] = useState<Country | null>(null);
  const [language, setLanguage] = useState<Language | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [cityOrTown, setCityOrTown] = useState<string | null>(null);
  const [cityOrTownId, setCityOrTownId] = useState<string | null>(null);

  async function loadProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !data) {
      setPlan(null);
      setCountry(null);
      setLanguage(null);
      setMeasurement('us');
      setName(null);
      setCityOrTown(null);
      setCityOrTownId(null);
      return;
    }

    const profile = data as Profile;
    setPlan(profile.membership_tier ?? null);
    setCountry(profile.country ?? null);
    setLanguage(profile.language ?? null);
    setMeasurement(profile.measurement ?? 'us');
    setName(profile.name ?? null);
    setCityOrTown(profile.city_or_town ?? null);
    setCityOrTownId(profile.city_or_town_id ?? null);
    if (profile.language === 'en' || profile.language === 'es') {
      setAppLanguage(profile.language);
    }
  }

  function clearProfile() {
    setPlan(null);
    setCountry(null);
    setLanguage(null);
    setMeasurement('us');
    setName(null);
    setCityOrTown(null);
    setCityOrTownId(null);
  }

  useEffect(() => {
    // The user id from the last auth event (undefined = no event yet).
    let currentUserId: string | null | undefined;

    async function syncSession(event: AuthChangeEvent, session: Session | null) {
      setAccessToken(session?.access_token ?? null);
      // Same user (token refresh, repeated sign-in event): keep the same user object,
      // so the profile, pools and test strips don't load again.
      const nextUserId = session?.user.id ?? null;
      if (event !== 'USER_UPDATED' && nextUserId === currentUserId) return;
      currentUserId = nextUserId;
      setUser(session?.user ?? null);

      if (session?.user) {
        await loadProfile(session.user.id);
      } else {
        clearProfile();
      }

      setLoading(false);
    }

    // Also sends INITIAL_SESSION with the saved session when the app starts.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      syncSession(event, session);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function refreshProfile() {
    if (user) await loadProfile(user.id);
  }

  return (
    <AuthContext.Provider
      value={{ user, accessToken, plan, loading, setUser, measurement, country, language, name, cityOrTown, cityOrTownId, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
