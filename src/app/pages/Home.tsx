import { Link } from 'react-router-dom';
import { Utensils, Users, Truck, Heart, TrendingUp, MapPin } from 'lucide-react';

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-annam-bg-light to-annam-bg-soft py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-6 text-annam-primary">
            Bridging Surplus Food to Those in Need
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Join AnnamConnect in our mission to reduce food waste and fight hunger. Connect surplus food donors with NGOs, orphanages, old age homes, and dedicated volunteers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/post-food"
              className="px-8 py-3 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
            >
              Post Surplus Food
            </Link>
            <Link
              to="/find-food"
              className="px-8 py-3 bg-annam-secondary text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
            >
              Find Food Near You
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">Our Impact So Far</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-annam-bg-soft rounded-xl shadow-md">
              <div className="flex justify-center mb-4">
                <Utensils className="w-12 h-12 text-annam-secondary" />
              </div>
              <div className="text-3xl text-annam-primary mb-2">45,000+</div>
              <p className="text-gray-600">Meals Distributed</p>
            </div>
            <div className="text-center p-6 bg-annam-bg-soft rounded-xl shadow-md">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-annam-secondary" />
              </div>
              <div className="text-3xl text-annam-primary mb-2">12,000+</div>
              <p className="text-gray-600">People Helped</p>
            </div>
            <div className="text-center p-6 bg-annam-bg-soft rounded-xl shadow-md">
              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-annam-cta" />
              </div>
              <div className="text-3xl text-annam-primary mb-2">500+</div>
              <p className="text-gray-600">Active Volunteers</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-annam-primary mb-4">How AnnamConnect Works</h2>
          <p className="text-center text-gray-700 mb-12 max-w-2xl mx-auto">
            Three simple steps to make a difference in your community
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-annam-secondary rounded-full flex items-center justify-center">
                  <Utensils className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-annam-primary mb-3">1. Donor Posts Food</h3>
              <p className="text-gray-600">
                Restaurants, caterers, or individuals post available surplus food with details about quantity and location.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-annam-secondary rounded-full flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-annam-primary mb-3">2. Receiver Gets Notified</h3>
              <p className="text-gray-600">
                NGOs, orphanages, and old age homes receive instant notifications about available food nearby.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-annam-secondary rounded-full flex items-center justify-center">
                  <Truck className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className="text-annam-primary mb-3">3. Volunteer Delivers</h3>
              <p className="text-gray-600">
                Dedicated volunteers coordinate pickup and delivery, ensuring food reaches those who need it most.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link
              to="/how-it-works"
              className="inline-block px-6 py-3 bg-annam-primary text-white rounded-lg hover:bg-opacity-90 transition-all"
            >
              Learn More About the Process
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <TrendingUp className="w-16 h-16 text-annam-cta mx-auto mb-6" />
          <h2 className="text-annam-primary mb-4">Ready to Make a Difference?</h2>
          <p className="text-gray-700 mb-8 text-lg">
            Whether you have surplus food to share, need food support, or want to volunteer, AnnamConnect welcomes you to join our community-driven mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-3 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
            >
              Register Now
            </Link>
            <Link
              to="/volunteers"
              className="px-8 py-3 bg-annam-secondary text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
