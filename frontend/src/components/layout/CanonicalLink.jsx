// Keeps <link rel="canonical"> pointing at the preferred address of the current page.
// WHY: the app answers on two addresses (custom domain and vercel.app). Without this,
// search engines would see every page twice. It is set per route instead of once in
// index.html, because one fixed value would mark every listing as a copy of the home page.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const CANONICAL_ORIGIN = 'https://rewear.paulsonj.me';

export default function CanonicalLink() {
  const { pathname } = useLocation();

  useEffect(() => {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = `${CANONICAL_ORIGIN}${pathname.replace(/\/+$/, '') || '/'}`;
  }, [pathname]);

  return null;
}
