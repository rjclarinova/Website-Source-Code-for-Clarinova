import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Vision from './pages/Vision';
import Approach from './pages/Approach';
import ValueProposition from './pages/ValueProposition';
import Advantage from './pages/Advantage';
import Contact from './pages/Contact';
import Careers from './pages/Careers';


function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/approach" element={<Approach />} />
          <Route path="/value-proposition" element={<ValueProposition />} />
          <Route path="/advantage" element={<Advantage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
