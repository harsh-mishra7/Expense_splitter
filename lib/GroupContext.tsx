'use client';
import { createContext, useContext, useEffect, useState, useMemo, ReactNode } from 'react';

import type { Group, UserSummary } from '@/components/groups/types';
import createDebtMatrix from './utils/debtMatrix';
import { normalizeMembers } from './utils/members';


interface GroupContextType {
  group : Group | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

interface GroupProviderProps {
  children: ReactNode;
  groupId: string;
}

const GroupContext = createContext<GroupContextType | undefined>(undefined);


export function useGroup() {
  const context = useContext(GroupContext);
  if (context === undefined) {
    throw new Error('useGroup must be used within a GroupProvider');
  }
  return context;
}



export function GroupProvider({ children, groupId}: GroupProviderProps) {

  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

 
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/groups/${encodeURIComponent(groupId)}`, {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        // Backend sometimes returns membership objects with a nested `user`
        // instead of plain users, so collapse both shapes to a user list.
        const members: UserSummary[] = normalizeMembers(data?.members);

        const debtMatrix = createDebtMatrix(members, data.expenses ?? [], data.settlements ?? []);

        const shaped: Group = {
          ...data,
          members,
          expenses: data.expenses ?? [],
          settlements: data.settlements ?? [],
          debtMatrix,
        } as Group;

        setGroup(shaped);
      } else {
        setError('Failed to fetch group data');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (groupId){
      fetchData();
    }
  }, [groupId]);

  const refetch = async () => {
    await fetchData();
  };


  const value: GroupContextType = useMemo(() => ({
    group,
    loading,
    error,
    refetch,
  }), [group, loading, error, refetch]);

  return (
    <GroupContext.Provider value={value}>
      {children}
    </GroupContext.Provider>
  );
}
