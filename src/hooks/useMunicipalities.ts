import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Municipality, MunicipalityInterest } from '../types/municipality';

export function useMunicipalities() {
  return useQuery({
    queryKey: ['municipalities'],
    queryFn: async () => {
      if (!supabase) throw new Error('Supabase não configurado');
      const { data, error } = await supabase
        .from('municipalities')
        .select('*')
        .order('name');
      if (error) throw new Error(error.message);
      return data as Municipality[];
    },
  });
}

export function useMunicipality(id: string) {
  return useQuery({
    queryKey: ['municipality', id],
    queryFn: async () => {
      if (!supabase) throw new Error('Supabase não configurado');
      const { data, error } = await supabase
        .from('municipalities')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw new Error(error.message);
      return data as Municipality;
    },
    enabled: !!id,
  });
}

export function useSearchMunicipalities(query: string) {
  return useQuery({
    queryKey: ['municipalities', 'search', query],
    queryFn: async () => {
      if (!supabase) throw new Error('Supabase não configurado');
      const { data, error } = await supabase
        .from('municipalities')
        .select('*')
        .ilike('name', `%${query}%`)
        .order('name');
      if (error) throw new Error(error.message);
      return data as Municipality[];
    },
    enabled: query.length >= 2,
  });
}

export function useUserInterests(userId: string) {
  return useQuery({
    queryKey: ['interests', userId],
    queryFn: async () => {
      if (!supabase) throw new Error('Supabase não configurado');
      const { data, error } = await supabase
        .from('municipality_interests')
        .select('*, municipalities(*)')
        .eq('user_id', userId);
      if (error) throw new Error(error.message);
      return data as (MunicipalityInterest & { municipalities: Municipality })[];
    },
    enabled: !!userId,
  });
}

export function useRegisterInterest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (municipalityId: string) => {
      if (!supabase) throw new Error('Supabase não configurado');
      const { data, error } = await supabase
        .from('municipality_interests')
        .insert({ municipality_id: municipalityId })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interests'] });
    },
  });
}