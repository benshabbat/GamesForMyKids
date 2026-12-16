'use client';
import { useState } from 'react';
import { useChildProfileStore } from '@/lib/stores/childProfileStore';

export const MAX_CHILD_PROFILES = 4;

/**
 * State for the "who's playing?" switcher: the child profiles, the edit
 * (delete) mode, and the add-profile dialog. Picking a profile always leaves
 * edit mode.
 */
export function useChildProfileSwitcher() {
  const { profiles, activeProfileId, addProfile, removeProfile, switchProfile } = useChildProfileStore();
  const [showAdd, setShowAdd] = useState(false);
  const [isManaging, setIsManaging] = useState(false);

  const selectProfile = (id: string | null) => {
    switchProfile(id);
    setIsManaging(false);
  };

  return {
    profiles,
    activeProfileId,
    isManaging,
    canAddProfile: profiles.length < MAX_CHILD_PROFILES && !isManaging,
    showAdd,
    toggleManaging: () => setIsManaging((m) => !m),
    openAdd: () => setShowAdd(true),
    closeAdd: () => setShowAdd(false),
    addProfile,
    removeProfile,
    selectProfile,
  };
}
