import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/app/components/Navbar';
import { Footer } from '@/app/components/Footer';
import { ScrollToTop } from '@/app/components/ScrollToTop';
import { Home } from '@/app/pages/Home';
import { About } from '@/app/pages/About';
import { HowItWorks } from '@/app/pages/HowItWorks';
import { UserRegistration } from '@/app/pages/UserRegistration';
import { PostFood } from '@/app/pages/PostFood';
import { FindFood } from '@/app/pages/FindFood';
import { Volunteers } from '@/app/pages/Volunteers';
import { Contact } from '@/app/pages/Contact';
import { NotFound } from '@/app/pages/NotFound';
import '@/styles/annam-colors.css';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/register" element={<UserRegistration />} />
            <Route path="/post-food" element={<PostFood />} />
            <Route path="/find-food" element={<FindFood />} />
            <Route path="/volunteers" element={<Volunteers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}