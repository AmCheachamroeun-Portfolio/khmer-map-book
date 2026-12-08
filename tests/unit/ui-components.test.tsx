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
    await user.click(screen.getByRole('tab', { name: /Districts \(/i }));
    expect(screen.getByText(/geoBoundaries \(ADM2\)/i)).toBeInTheDocument();
  });

  it('shows temple architecture, Then & Now slider, nature profile, 3D tab, and 360° tab only where authentic assets exist', () => {
    const { rerender } = render(
      <MemoryRouter>
        <LandmarkDetailPanel landmark={LANDMARKS_BY_ID['angkor-wat']} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Temple Architecture & History')).toBeInTheDocument();
    expect(screen.getByText('Suryavarman II')).toBeInTheDocument();
    expect(screen.getByText(/Architectural Anatomy of Angkor Wat/i)).toBeInTheDocument();
    expect(screen.getByText(/Angkor Wat Western Facade/i)).toBeInTheDocument();
    // Angkor Wat does not have a bundled licensed 3D scan or 360° cubemap -> no misleading tabs
    expect(screen.queryByRole('tab', { name: /3D Viewer/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: /360°/i })).not.toBeInTheDocument();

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
    expect(screen.getByRole('tab', { name: /3D Viewer/i })).toBeInTheDocument();

    // Central Market has verified CC0 6-face 360° cubemap -> shows 360° tab
    rerender(
      <MemoryRouter>
        <LandmarkDetailPanel landmark={LANDMARKS_BY_ID['central-market']} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('tab', { name: /360°/i })).toBeInTheDocument();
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
