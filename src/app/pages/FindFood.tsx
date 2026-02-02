import { useState } from 'react';
import { MapPin, Clock, Users, Filter, Utensils } from 'lucide-react';

// Mock data for available food listings
const mockFoodListings = [
  {
    id: 1,
    foodType: 'Vegetarian',
    quantity: 50,
    location: 'Andheri West, Mumbai',
    timePosted: '30 mins ago',
    timePrepared: '12:30 PM',
    donor: 'Taj Catering Services',
    deliveryOption: 'Pickup or Delivery',
    distance: '2.5 km',
  },
  {
    id: 2,
    foodType: 'Non-Vegetarian',
    quantity: 30,
    location: 'Bandra East, Mumbai',
    timePosted: '1 hour ago',
    timePrepared: '11:00 AM',
    donor: 'Paradise Restaurant',
    deliveryOption: 'Pickup Only',
    distance: '4.2 km',
  },
  {
    id: 3,
    foodType: 'Vegan',
    quantity: 40,
    location: 'Powai, Mumbai',
    timePosted: '45 mins ago',
    timePrepared: '1:00 PM',
    donor: 'Green Leaf Cafe',
    deliveryOption: 'Delivery Available',
    distance: '5.8 km',
  },
  {
    id: 4,
    foodType: 'Mixed (Veg & Non-Veg)',
    quantity: 100,
    location: 'Juhu, Mumbai',
    timePosted: '2 hours ago',
    timePrepared: '10:30 AM',
    donor: 'Grand Banquet Hall',
    deliveryOption: 'Flexible',
    distance: '3.1 km',
  },
  {
    id: 5,
    foodType: 'Vegetarian',
    quantity: 75,
    location: 'Goregaon West, Mumbai',
    timePosted: '20 mins ago',
    timePrepared: '1:30 PM',
    donor: 'Shree Krishna Caterers',
    deliveryOption: 'Pickup or Delivery',
    distance: '6.5 km',
  },
];

export function FindFood() {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedFoodType, setSelectedFoodType] = useState('');

  const filteredListings = mockFoodListings.filter((listing) => {
    if (selectedFoodType && listing.foodType !== selectedFoodType) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-annam-bg-light to-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-annam-secondary rounded-full flex items-center justify-center">
              <MapPin className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-annam-primary mb-2">Find Available Food</h1>
          <p className="text-gray-600">
            Browse surplus food listings from donors in your area
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-annam-secondary" />
            <h3 className="text-annam-primary">Filter Results</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="city" className="block text-gray-700 mb-2 text-sm">
                Filter by City
              </label>
              <select
                id="city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-2 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
              >
                <option value="">All Cities</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Pune">Pune</option>
              </select>
            </div>
            <div>
              <label htmlFor="foodType" className="block text-gray-700 mb-2 text-sm">
                Filter by Food Type
              </label>
              <select
                id="foodType"
                value={selectedFoodType}
                onChange={(e) => setSelectedFoodType(e.target.value)}
                className="w-full px-4 py-2 bg-annam-bg-soft border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-annam-secondary"
              >
                <option value="">All Types</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Mixed (Veg & Non-Veg)">Mixed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Food Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <div key={listing.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Card Header */}
              <div className="bg-annam-secondary text-white px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Utensils className="w-4 h-4" />
                    {listing.foodType}
                  </span>
                  <span className="text-sm">{listing.distance}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Donor</p>
                  <p className="text-annam-primary">{listing.donor}</p>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-gray-700 text-sm">{listing.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-annam-secondary" />
                  <div>
                    <p className="text-sm text-gray-500">Serves</p>
                    <p className="text-gray-700">{listing.quantity} people</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-annam-secondary" />
                  <div>
                    <p className="text-sm text-gray-500">Prepared at</p>
                    <p className="text-gray-700 text-sm">{listing.timePrepared}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Delivery Option</p>
                  <p className="text-sm text-annam-primary">{listing.deliveryOption}</p>
                </div>

                <div className="pt-1">
                  <p className="text-xs text-gray-400">Posted {listing.timePosted}</p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 pb-4">
                <button className="w-full py-3 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all">
                  Request Pickup
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredListings.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No food listings found matching your filters.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-annam-bg-soft p-6 rounded-xl">
          <h3 className="text-annam-primary mb-3">How to Request Food</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-annam-secondary">•</span>
              <span>Click "Request Pickup" on any listing to express interest</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-annam-secondary">•</span>
              <span>A volunteer will be notified to coordinate pickup or delivery</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-annam-secondary">•</span>
              <span>You'll receive confirmation with contact details</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-annam-secondary">•</span>
              <span>Please pick up food within the agreed timeframe to maintain quality</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
