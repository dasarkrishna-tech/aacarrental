import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface RouterContextType {
  path: string;
  currentPath: string;
  navigate: (to: string, state?: unknown) => void;
  openBookingModal: (carName?: string) => void;
  selectedCarForModal: string | null;
  isBookingModalOpen: boolean;
  closeBookingModal: () => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

function getRepoBasePath(): string {
  if (typeof window === 'undefined') return '';
  const pathname = window.location.pathname || '';
  // Check if hosted on github.io subpath (e.g. /my-repo/)
  if (window.location.hostname.endsWith('github.io')) {
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0 && !segments[0].includes('.')) {
      return '/' + segments[0];
    }
  }
  return '';
}

function getCurrentRoute(): string {
  if (typeof window === 'undefined') return '/';

  // 1. Support Hash routing (100% resilient on static hosts)
  const hash = window.location.hash;
  if (hash) {
    if (hash.startsWith('#/')) return hash.slice(1);
    if (hash.startsWith('#') && hash.length > 1) return '/' + hash.slice(1).replace(/^\/+/, '');
  }

  // 2. Check Pathname
  let pathname = window.location.pathname || '/';
  
  // Strip trailing index.html if present
  pathname = pathname.replace(/\/index\.html$/, '');

  // Strip GitHub repository base segment if present
  const repoBase = getRepoBasePath();
  if (repoBase && pathname.startsWith(repoBase)) {
    pathname = pathname.slice(repoBase.length);
  }

  const baseUrl = import.meta.env.BASE_URL || '/';
  if (baseUrl && baseUrl !== '/' && baseUrl !== './' && pathname.startsWith(baseUrl)) {
    pathname = pathname.slice(baseUrl.length - 1);
  }

  if (!pathname.startsWith('/')) {
    pathname = '/' + pathname;
  }
  return pathname || '/';
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => getCurrentRoute());

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedCarForModal, setSelectedCarForModal] = useState<string | null>(null);

  useEffect(() => {
    const handleNavigation = () => {
      setPath(getCurrentRoute());
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handleNavigation);
    window.addEventListener('hashchange', handleNavigation);
    return () => {
      window.removeEventListener('popstate', handleNavigation);
      window.removeEventListener('hashchange', handleNavigation);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    // Normalize path
    let normalized = to;
    if (!normalized.startsWith('/')) {
      normalized = '/' + normalized;
    }
    // Remove trailing slash if not root
    if (normalized.length > 1 && normalized.endsWith('/')) {
      normalized = normalized.slice(0, -1);
    }

    if (window.location.hash && window.location.hash.startsWith('#/')) {
      window.location.hash = '#' + normalized;
      setPath(normalized);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const base = (import.meta.env.BASE_URL && import.meta.env.BASE_URL !== './' && import.meta.env.BASE_URL !== '/')
      ? import.meta.env.BASE_URL.replace(/\/$/, '')
      : getRepoBasePath();
    const targetUrl = base + normalized;

    if (window.location.pathname !== targetUrl) {
      try {
        window.history.pushState({}, '', targetUrl);
      } catch {
        window.location.hash = '#' + normalized;
      }
      setPath(normalized);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openBookingModal = useCallback((carName?: string) => {
    setSelectedCarForModal(carName || null);
    setIsBookingModalOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsBookingModalOpen(false);
    setSelectedCarForModal(null);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        path,
        currentPath: path,
        navigate,
        openBookingModal,
        selectedCarForModal,
        isBookingModalOpen,
        closeBookingModal,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}
