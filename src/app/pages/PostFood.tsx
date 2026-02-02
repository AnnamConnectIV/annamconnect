import { useState } from 'react';
import { Utensils, MapPin, Clock, Users } from 'lucide-react';

export function PostFood() {
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    timePrepared: '',
    pickupLocation: '',
    address: '',
    deliveryOption: '',
    contactName: '',
    contactPhone: '',
    additionalNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Food posted:', formData);
    alert('Food posting submitted successfully! Nearby receivers will be notified.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-annam-bg-light to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-annam-cta rounded-full flex items-center justify-center">
              <Utensils className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-annam-primary mb-2">Post Surplus Food</h1>
          <p className="text-gray-600">
            Help reduce waste by sharing your surplus food with those in need
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <Clock className="w-6 h-6 text-annam-secondary mx-auto mb-2" />
            <p className="text-sm text-gray-600">Post within 2 hours of preparation</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <MapPin className="w-6 h-6 text-annam-secondary mx-auto mb-2" />
            <p className="text-sm text-gray-600">Local receivers will be notified</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <Users className="w-6 h-6 text-annam-secondary mx-auto mb-2" />
            <p className="text-sm text-gray-600">Volunteers will coordinate pickup</p>
          </div>
        </div>

        {/* Post Food Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Food Type */}
            <div>
              <label htmlFor="foodType" className="block text-gray-700 mb-2">
                Food Type *
              </label>
              <select
                id="foodType"
                name="foodType"
                value={formData.foodType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
              >
                <option value="">Select food type</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="non-vegetarian">Non-Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="mixed">Mixed (Veg & Non-Veg)</option>
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="block text-gray-700 mb-2">
                Quantity (Number of People) *
              </label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                min="1"
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="e.g., 50 people"
              />
            </div>

            {/* Time Prepared */}
            <div>
              <label htmlFor="timePrepared" className="block text-gray-700 mb-2">
                Time Food Was Prepared *
              </label>
              <input
                type="time"
                id="timePrepared"
                name="timePrepared"
                value={formData.timePrepared}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
              />
            </div>

            {/* Pickup Location */}
            <div>
              <label htmlFor="pickupLocation" className="block text-gray-700 mb-2">
                Pickup Location (City/Area) *
              </label>
              <input
                type="text"
                id="pickupLocation"
                name="pickupLocation"
                value={formData.pickupLocation}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="e.g., Andheri West, Mumbai"
              />
            </div>

            {/* Full Address */}
            <div>
              <label htmlFor="address" className="block text-gray-700 mb-2">
                Full Pickup Address *
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary resize-none"
                placeholder="Complete address with landmark"
              />
            </div>

            {/* Delivery Option */}
            <div>
              <label htmlFor="deliveryOption" className="block text-gray-700 mb-2">
                Delivery Option *
              </label>
              <select
                id="deliveryOption"
                name="deliveryOption"
                value={formData.deliveryOption}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
              >
                <option value="">Select option</option>
                <option value="pickup-only">Pickup Only</option>
                <option value="delivery-available">Delivery Available</option>
                <option value="flexible">Flexible (Pickup or Delivery)</option>
              </select>
            </div>

            {/* Contact Name */}
            <div>
              <label htmlFor="contactName" className="block text-gray-700 mb-2">
                Contact Person Name *
              </label>
              <input
                type="text"
                id="contactName"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="Your name"
              />
            </div>

            {/* Contact Phone */}
            <div>
              <label htmlFor="contactPhone" className="block text-gray-700 mb-2">
                Contact Phone Number *
              </label>
              <input
                type="tel"
                id="contactPhone"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Additional Notes */}
            <div>
              <label htmlFor="additionalNotes" className="block text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                id="additionalNotes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary resize-none"
                placeholder="Any special instructions or information..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
            >
              Post Food Availability
            </button>
          </form>

          <div className="mt-6 p-4 bg-annam-bg-light rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> Once posted, nearby NGOs, orphanages, and receivers will be instantly notified. 
              A volunteer will contact you to coordinate pickup or delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
