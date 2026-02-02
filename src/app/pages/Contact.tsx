import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-annam-primary to-annam-secondary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <MessageSquare className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl mb-6">Contact Us</h1>
          <p className="text-lg md:text-xl opacity-90">
            We're here to help. Reach out with any questions or concerns.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2 className="text-annam-primary mb-6">Get in Touch</h2>
                <p className="text-gray-600 mb-6">
                  Have questions about AnnamConnect? Need support? We're here to assist you.
                </p>
              </div>

              <div className="bg-annam-bg-soft p-6 rounded-xl space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-annam-secondary mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a href="mailto:contact@annamconnect.org" className="text-annam-primary hover:underline">
                      contact@annamconnect.org
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-annam-secondary mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <a href="tel:+919876543210" className="text-annam-primary hover:underline">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-annam-secondary mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-gray-700">
                      AnnamConnect Foundation<br />
                      123 Service Road, Andheri<br />
                      Mumbai, Maharashtra 400053
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-annam-bg-light p-6 rounded-xl">
                <h3 className="text-annam-primary mb-3">Office Hours</h3>
                <div className="text-sm space-y-1 text-gray-700">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                  <p className="text-xs text-gray-500 mt-3">
                    Emergency food coordination available 24/7
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-annam-bg-soft p-8 rounded-xl shadow-md">
                <h2 className="text-annam-primary mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2 text-sm">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2 text-sm">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2 text-sm">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-gray-700 mb-2 text-sm">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="donor">Donor Support</option>
                      <option value="receiver">Receiver Support</option>
                      <option value="volunteer">Volunteer Question</option>
                      <option value="technical">Technical Issue</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-2 text-sm">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-annam-primary mb-8">Find Us</h2>
          <div className="bg-annam-secondary rounded-xl overflow-hidden shadow-lg" style={{ height: '400px' }}>
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center">
                <MapPin className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl">AnnamConnect Foundation</p>
                <p className="text-sm opacity-90">123 Service Road, Andheri, Mumbai</p>
                <p className="text-xs opacity-75 mt-2">Interactive map placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-annam-bg-soft p-6 rounded-xl">
              <h3 className="text-annam-primary mb-2">How quickly do you respond to inquiries?</h3>
              <p className="text-gray-700">
                We typically respond to all inquiries within 24 hours during business days. Urgent food coordination matters are handled immediately.
              </p>
            </div>
            <div className="bg-annam-bg-soft p-6 rounded-xl">
              <h3 className="text-annam-primary mb-2">Can I visit your office?</h3>
              <p className="text-gray-700">
                Yes! We welcome visits during office hours. Please call ahead to schedule an appointment so we can give you our full attention.
              </p>
            </div>
            <div className="bg-annam-bg-soft p-6 rounded-xl">
              <h3 className="text-annam-primary mb-2">How do I report a technical issue?</h3>
              <p className="text-gray-700">
                Select "Technical Issue" in the contact form above, or email us directly at support@annamconnect.org with details about the problem.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
