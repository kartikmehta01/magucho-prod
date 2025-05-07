import { useEffect, useState } from 'react';

/**
 * Custom hook that safely accesses the Next.js router only on the client side
 * This avoids the "NextRouter was not mounted" error
 */
export function useClientRouter() {
  const [router, setRouter] = useState<any>(null);
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    // Only import and use the router on the client side
    const { useRouter } = require('next/router');
    const routerInstance = useRouter();
    
    setRouter(routerInstance);
    
    // Set ready state based on router's ready state
    if (routerInstance.isReady) {
      setIsReady(true);
    } else {
      // Listen for when the router becomes ready
      const handleRouteChangeComplete = () => {
        setIsReady(true);
      };
      
      routerInstance.events.on('routeChangeComplete', handleRouteChangeComplete);
      
      return () => {
        routerInstance.events.off('routeChangeComplete', handleRouteChangeComplete);
      };
    }
  }, []);
  
  return {
    router,
    isReady,
    // Safe versions of common router properties
    pathname: isReady && router ? router.pathname : '',
    query: isReady && router ? router.query : {},
    asPath: isReady && router ? router.asPath : '',
    // Safe method to navigate
    push: (url: string, as?: string, options?: any) => {
      if (isReady && router) {
        return router.push(url, as, options);
      }
      return Promise.resolve(false);
    }
  };
} 