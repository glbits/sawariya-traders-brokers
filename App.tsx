import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Methodology } from './pages/Methodology';
import { Performance } from './pages/Performance';
import { Contact } from './pages/Contact';
import { Blog } from './pages/Blog';
import { Legal } from './pages/Legal';
import { LiveMarket } from './pages/LiveMarket';

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/performance" element={<Performance />} />
          
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/live-market" element={<LiveMarket />} />
          <Route path="/legal/:slug" element={<Legal />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
