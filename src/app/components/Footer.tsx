import { Heart, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-annam-primary text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Mission */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6 fill-annam-cta text-annam-cta" />
              <span className="text-lg font-semibold">AnnamConnect</span>
            </div>
            <p className="text-sm text-annam-bg-light">
              Bridging the gap between surplus food and those in need. Together, we reduce waste and feed communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <Link to="/about" className="block hover:text-annam-bg-light transition-colors">
                About Us
              </Link>
              <Link to="/how-it-works" className="block hover:text-annam-bg-light transition-colors">
                How It Works
              </Link>
              <Link to="/volunteers" className="block hover:text-annam-bg-light transition-colors">
                Become a Volunteer
              </Link>
              <Link to="/contact" className="block hover:text-annam-bg-light transition-colors">
                Contact Support
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="mb-4">Connect With Us</h4>
            <div className="space-y-2 text-sm mb-4">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                contact@annamconnect.org
              </p>
              <p>Phone: +91 98765 43210</p>
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-annam-bg-light transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-annam-bg-light transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-annam-bg-light transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-annam-secondary mt-8 pt-6 text-center text-sm text-annam-bg-light">
          <p>&copy; 2026 AnnamConnect. All rights reserved. Building a hunger-free community.</p>
        </div>
      </div>
    </footer>
  );
}
