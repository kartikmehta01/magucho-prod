import { useEffect, useState } from 'react';

/**
 * Custom hook that safely accesses Next.js router functionality only on the client side
 * This provides a unified interface regardless of which Next.js router version is used
 */
export function useClientRouter() {
  const [pathname, setPathname] = useState('');
  const [query, setQuery] = useState<Record<string, any>>({});
  const [asPath, setAsPath] = useState('');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Only execute on the client side
    if (typeof window === 'undefined') {
      return;
    }

    let router: any = null;
    
    // First, try to use the App Router (newer Next.js versions)
    try {
      const useNavigation = require('next/navigation');
      if (useNavigation && typeof useNavigation.usePathname === 'function') {
        // We're in an App Router context, but we can't call hooks here
        // Instead we'll use window.location for basic routing info
        setPathname(window.location.pathname);
        
        // Parse query params from URL
        const searchParams = new URLSearchParams(window.location.search);
        const queryObj: Record<string, string> = {};
        searchParams.forEach((value, key) => {
          queryObj[key] = value;
        });
        
        setQuery(queryObj);
        setAsPath(window.location.pathname + window.location.search);
        setIsReady(true);
        return;
      }
    } catch (e) {
      console.log('App Router not available, falling back to Pages Router');
    }
    
    // Fall back to Pages Router (traditional Next.js)
    try {
      const nextRouter = require('next/router');
      
      // Access the singleton router instance
      if (nextRouter.router && Object.keys(nextRouter.router).length > 0) {
        router = nextRouter.router;
      } else if (nextRouter.default && nextRouter.default.router) {
        router = nextRouter.default.router;
      } else {
        // Last resort fallback to window.location
        setPathname(window.location.pathname);
        const searchParams = new URLSearchParams(window.location.search);
        const queryObj: Record<string, string> = {};
        searchParams.forEach((value, key) => {
          queryObj[key] = value;
        });
        setQuery(queryObj);
        setAsPath(window.location.pathname + window.location.search);
        setIsReady(true);
        return;
      }
      
      // Update state with current router values
      const updateRouterState = () => {
        if (router) {
          setPathname(router.pathname || '');
          setQuery(router.query || {});
          setAsPath(router.asPath || '');
          setIsReady(true);
        }
      };
      
      updateRouterState();
      
      // Listen for route changes
      if (router.events) {
        router.events.on('routeChangeComplete', updateRouterState);
        
        return () => {
          router.events.off('routeChangeComplete', updateRouterState);
        };
      }
    } catch (e) {
      console.error('Error initializing router:', e);
      // Final fallback using window.location
      setPathname(window.location.pathname);
      setQuery({});
      setAsPath(window.location.pathname + window.location.search);
      setIsReady(true);
    }
  }, []);
  
  // Safe method to navigate
  const push = (url: string, as?: string, options?: any) => {
    if (typeof window === 'undefined') {
      return Promise.resolve(false);
    }
    
    try {
      // Try Pages Router first
      const nextRouter = require('next/router');
      if (nextRouter.router && nextRouter.router.push) {
        return nextRouter.router.push(url, as, options);
      } else if (nextRouter.default && nextRouter.default.router && nextRouter.default.router.push) {
        return nextRouter.default.router.push(url, as, options);
      }
    } catch (e) {
      // Fall back to standard navigation
      window.location.href = url;
      return Promise.resolve(true);
    }
    
    // Default fallback
    window.location.href = url;
    return Promise.resolve(true);
  };
  
  return {
    pathname,
    query,
    asPath,
    isReady,
    push
  };
} 