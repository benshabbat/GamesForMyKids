// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import SettingsPanel from '@/app/games/building/components/controls/SettingsPanel';
import { useBuildingStore } from '@/app/games/building/store/buildingStore';

describe('building settings panel', () => {
  afterEach(cleanup);

  // The game has no way to load a build back, so a "שמור" button could only pretend to save.
  it('has no save button that saves nothing', () => {
    const { queryByRole } = render(<SettingsPanel />);
    expect(queryByRole('button', { name: /שמור/ })).toBeNull();
    expect('saveCreation' in useBuildingStore.getState()).toBe(false);
  });
});
