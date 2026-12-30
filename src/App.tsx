import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Newsletter from './components/Newsletter';
import Home from './pages/Home';
import Music from './pages/Music';
import Album from './pages/Album';
import Shows from './pages/Shows';
import Gallery from './pages/Gallery';
import About from './pages/History';

import { getMetaTags, getRouteSeo, getStructuredData, structuredDataId } from './seo';

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element!.setAttribute(key, value);
  });
}

function upsertLink(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element!.setAttribute(key, value);
  });
}

function upsertJsonLd(id: string, schema: Record<string, unknown>) {
  let element = document.head.querySelector<HTMLScriptElement>(`#${id}`);
  if (!element) {
    element = document.createElement('script');
    element.id = id;
    element.type = 'application/ld+json';
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(schema);
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        requestAnimationFrame(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    if (!seo) return;

    document.title = seo.title;
    upsertLink('link[rel="canonical"]', {
      rel: 'canonical',
      href: seo.canonicalUrl,
    });
    for (const attributes of getMetaTags(pathname)) {
      const key = attributes.property ? 'property' : 'name';
      upsertMeta(`meta[${key}="${attributes[key]}"]`, attributes);
    }
    upsertJsonLd(structuredDataId, getStructuredData(pathname));
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <RouteSeo />
      <div className="min-h-screen flex flex-col font-sans selection:bg-retro-pink selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/newsletter" element={<Newsletter standalone />} />
            <Route path="/album" element={<Album />} />
            <Route path="/playlist" element={<Music />} />
            <Route path="/booking" element={<Shows />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/history" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
