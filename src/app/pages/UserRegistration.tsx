import { useState } from 'react';
import { UserPlus, Building2 } from 'lucide-react';

export function UserRegistration() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    userType: '',
    organizationName: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Registration submitted successfully! We will contact you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-annam-bg-light to-annam-bg-soft py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-annam-primary rounded-full flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-annam-primary mb-2">Join AnnamConnect</h1>
          <p className="text-gray-600">
            Register to start donating, receiving, or volunteering
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="Enter your full name"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="your.email@example.com"
              />
            </div>

            {/* City/Location */}
            <div>
              <label htmlFor="city" className="block text-gray-700 mb-2">
                City / Location *
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="Mumbai, Delhi, Bangalore, etc."
              />
            </div>

            {/* User Type */}
            <div>
              <label htmlFor="userType" className="block text-gray-700 mb-2">
                I want to register as *
              </label>
              <select
                id="userType"
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
              >
                <option value="">Select user type</option>
                <option value="donor">Donor (Restaurant, Caterer, Individual)</option>
                <option value="receiver">Receiver (NGO, Orphanage, Old Age Home)</option>
                <option value="volunteer">Volunteer (Delivery Support)</option>
              </select>
            </div>

            {/* Organization Name (Optional) */}
            <div>
              <label htmlFor="organizationName" className="block text-gray-700 mb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-annam-secondary" />
                Organization Name (Optional)
              </label>
              <input
                type="text"
                id="organizationName"
                name="organizationName"
                value={formData.organizationName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="Your organization or restaurant name"
              />
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary resize-none"
                placeholder="Any additional information you'd like to share..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
            >
              Submit Registration
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            By registering, you agree to our terms of service and community guidelines.
          </p>
        </div>
      </div>
    </div>
  );
}
