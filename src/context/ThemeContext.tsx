import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react';
import { useColorScheme } from 'react-native';
import { Theme, ThemeMode, createTheme } from '../theme';
import { supabase } from '../services/superbase';

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: createTheme('light'),
  toggleTheme: () => {},
  setThemeMode: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(
    systemScheme === 'dark' ? 'dark' : 'light',
  );

  // Load saved theme from Supabase when the provider mounts
  useEffect(() => {
    loadTheme();
  }, []);

  // When auth state changes, re-load theme (login) or fall back to system (logout)
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        await loadTheme();
      } else if (event === 'SIGNED_OUT') {
        setMode(systemScheme === 'dark' ? 'dark' : 'light');
      }
    });

    return () => subscription.unsubscribe();
  }, [systemScheme]);

  const loadTheme = async () => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;

      const { data, error } = await supabase
        .from('user_preferences')
        .select('theme')
        .eq('user_id', session.user.id)
        .single();

      if (!error && data?.theme) {
        setMode(data.theme as ThemeMode);
      }
    } catch {
      // user_preferences table may not exist yet — silently fall back
    }
  };

  const saveTheme = async (newMode: ThemeMode) => {
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) return;

      await supabase
        .from('user_preferences')
        .upsert({ user_id: session.user.id, theme: newMode }, { onConflict: 'user_id' });
    } catch {
      // Silently fail — theme still switches locally
    }
  };

  const toggleTheme = useCallback(() => {
    setMode(prev => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      saveTheme(next);
      return next;
    });
  }, []);

  const setThemeMode = useCallback((newMode: ThemeMode) => {
    setMode(newMode);
    saveTheme(newMode);
  }, []);

  const theme = useMemo(() => createTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
