import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { useCart } from '@/context/CartContext';
import { supabase } from '../../utils/supabase';

export default function AuthWatcher() {
  const { clearCart } = useCart();

  useEffect(() => {
    if (!supabase || Platform.OS === 'web') return;
    supabase.auth.startAutoRefresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        supabase?.auth.startAutoRefresh();
      } else {
        supabase?.auth.stopAutoRefresh();
      }
    });
    return () => {
      subscription.remove();
      supabase?.auth.stopAutoRefresh();
    };
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') clearCart();
    });
    return () => data.subscription.unsubscribe();
  }, [clearCart]);

  return null;
}
