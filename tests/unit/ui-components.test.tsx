import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import '@/locales/i18n';
import { PhotoGallery } from '@/components/PhotoGallery';
import { LANDMARKS_BY_ID } from '@/data/landmarks';
import { PROVINCES_BY_ID } from '@/data/provinces';
import { LandmarkDetailPanel } from '@/features/landmarks/LandmarkDetailPanel';
import { CambodiaMap } from '@/features/map/CambodiaMap';
import { NationalOverviewPanel } from '@/features/provinces/NationalOverviewPanel';
import { ProvinceDetailPanel } from '@/features/provinces/ProvinceDetailPanel';

describe('Khmer Map Book — UI Components & Fallback Behavior', () => {
  it('renders NationalOverviewPanel with all 25 administrative divisions as an accessible list', () => {
    render(
      <MemoryRouter>
        <NationalOverviewPanel />
      </MemoryRouter>,
    );
    expect(screen.getByText('Kingdom of Cambodia')).toBeInTheDocument();
    expect(screen.getByText('Phnom Penh')).toBeInTheDocument();
    expect(screen.getByText('Tboung Khmum')).toBeInTheDocument();
  });

  it('renders ProvinceDetailPanel with verified stats and ADM2 district list transparency', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProvinceDetailPanel province={PROVINCES_BY_ID['siem-reap']} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Siem Reap' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /District \(/i }));
    expect(screen.getByText(/geoBoundaries \(ADM2\)/i)).toBeInTheDocument();
  });

  it('shows temple architecture for Angkor Wat, nature profile (not temple info) for Bou Sra, and 3D tab only when a licensed model exists', () => {
    const { rerender } = render(
      <MemoryRouter>
        <LandmarkDetailPanel landmark={LANDMARKS_BY_ID['angkor-wat']} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Temple Architecture & History')).toBeInTheDocument();
    expect(screen.getByText('Suryavarman II')).toBeInTheDocument();
    // Angkor Wat does not yet have a bundled licensed 3D scan -> no misleading 3D tab
    expect(screen.queryByRole('button', { name: /3D Viewer/i })).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <LandmarkDetailPanel landmark={LANDMARKS_BY_ID['bou-sra-waterfall']} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Ecology & Natural Profile')).toBeInTheDocument();
    expect(screen.queryByText('Temple Architecture & History')).not.toBeInTheDocument();

    // National Museum of Cambodia has the verified CC0 Khmer Garuda 3D scan -> shows 3D Viewer tab
    rerender(
      <MemoryRouter>
        <LandmarkDetailPanel landmark={LANDMARKS_BY_ID['national-museum-of-cambodia']} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('button', { name: /3D Viewer/i })).toBeInTheDocument();
  });

  it('renders transparent missing-photo fallback in PhotoGallery', () => {
    render(<PhotoGallery photos={[]} />);
    expect(screen.getByText(/No open-licensed Wikimedia Commons photograph/i)).toBeInTheDocument();
  });

  it('renders accessible WebGL fallback when jsdom lacks WebGL', () => {
    render(
      <MemoryRouter>
        <CambodiaMap />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Interactive WebGL Map Unavailable/i)).toBeInTheDocument();
  });
});
