import { Link } from 'react-router-dom';
import { Heart, Truck, Clock, Award, Users, CheckCircle } from 'lucide-react';

export function Volunteers() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-annam-cta to-annam-secondary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 fill-white" />
          <h1 className="text-4xl md:text-5xl mb-6">Become a Volunteer</h1>
          <p className="text-lg md:text-xl opacity-90">
            Be the bridge that connects surplus food to hungry hearts. Join our community of changemakers.
          </p>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">Why Volunteer With AnnamConnect?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-annam-bg-soft p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-annam-primary">Make a Real Impact</h3>
              </div>
              <p className="text-gray-700">
                Every delivery you make directly feeds families in need and prevents perfectly good food from going to waste. Your time creates tangible change in your community.
              </p>
            </div>

            <div className="bg-annam-bg-soft p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-annam-primary">Build Community Connections</h3>
              </div>
              <p className="text-gray-700">
                Connect with like-minded individuals, local NGOs, and businesses committed to social good. Build meaningful relationships while serving your community.
              </p>
            </div>

            <div className="bg-annam-bg-soft p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-annam-primary">Flexible Schedule</h3>
              </div>
              <p className="text-gray-700">
                Volunteer on your own time. Choose pickups that fit your schedule, whether it's weekly, monthly, or whenever you're available.
              </p>
            </div>

            <div className="bg-annam-bg-soft p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-annam-primary">Recognition & Growth</h3>
              </div>
              <p className="text-gray-700">
                Earn recognition for your contributions, gain valuable experience in social work, and develop leadership skills through our volunteer program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Role */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">Your Role as a Volunteer</h2>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-annam-primary mb-2">Receive Notifications</h3>
                  <p className="text-gray-700">
                    Get alerts when food is available for pickup in your area. You choose which requests to accept based on your availability and location.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-annam-primary mb-2">Coordinate Pickup</h3>
                  <p className="text-gray-700">
                    Contact the donor to arrange a convenient pickup time. Ensure proper food handling and transportation to maintain quality and safety.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-annam-primary mb-2">Deliver to Receivers</h3>
                  <p className="text-gray-700">
                    Transport food to the designated NGO, orphanage, or old age home. Confirm successful delivery through the platform.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-annam-primary mb-2">Provide Feedback</h3>
                  <p className="text-gray-700">
                    Share your experience and any observations to help improve the process. Your feedback helps us serve the community better.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">Volunteer Requirements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-annam-bg-soft p-6 rounded-xl">
              <h3 className="text-annam-primary mb-3">What You Need</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>A vehicle (bike, car, or other transport)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>Valid ID proof for verification</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>Smartphone with internet access</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>Commitment to food safety and hygiene</span>
                </li>
              </ul>
            </div>

            <div className="bg-annam-bg-soft p-6 rounded-xl">
              <h3 className="text-annam-primary mb-3">What We Provide</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>Training on food handling and safety</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>AnnamConnect volunteer identification</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>24/7 support for any issues during delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                  <span>Certificates of appreciation for your service</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-annam-primary mb-8">Volunteer Impact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl text-annam-cta mb-2">500+</div>
              <p className="text-gray-600">Active Volunteers</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl text-annam-cta mb-2">2,800+</div>
              <p className="text-gray-600">Deliveries Completed</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl text-annam-cta mb-2">45,000+</div>
              <p className="text-gray-600">Meals Delivered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-annam-primary mb-4">Ready to Make a Difference?</h2>
          <p className="text-gray-700 mb-8 text-lg">
            Join hundreds of volunteers who are helping build a hunger-free community. Your time and compassion can change lives.
          </p>
          <Link
            to="/register"
            className="inline-block px-10 py-4 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
          >
            Sign Up as a Volunteer
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            Registration takes less than 2 minutes. Start volunteering today!
          </p>
        </div>
      </section>
    </div>
  );
}
