import { Utensils, Bell, Truck, MapPin, Clock, CheckCircle } from 'lucide-react';

export function HowItWorks() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-annam-secondary to-annam-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-6">How It Works</h1>
          <p className="text-lg md:text-xl opacity-90">
            A simple, efficient process that connects surplus food with those who need it
          </p>
        </div>
      </section>

      {/* Step-by-Step Flow */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">The Complete Journey</h2>

          {/* Step 1: Donor Posts Food */}
          <div className="mb-16">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3 flex justify-center">
                <div className="w-32 h-32 bg-gradient-to-br from-annam-cta to-annam-secondary rounded-full flex items-center justify-center shadow-lg">
                  <Utensils className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="md:w-2/3 bg-annam-bg-soft p-8 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 bg-annam-primary text-white rounded-full flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-annam-primary">Donor Posts Surplus Food</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Restaurants, caterers, event organizers, or individuals with surplus food log into the platform and post details about available food.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Food type (vegetarian/non-vegetarian)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Quantity (number of people it can serve)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Pickup location and time window</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Delivery or pickup preference</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step 2: Receiver Gets Notified */}
          <div className="mb-16">
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="md:w-1/3 flex justify-center">
                <div className="w-32 h-32 bg-gradient-to-br from-annam-secondary to-annam-primary rounded-full flex items-center justify-center shadow-lg">
                  <Bell className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="md:w-2/3 bg-annam-bg-soft p-8 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 bg-annam-primary text-white rounded-full flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-annam-primary">Receivers Get Instant Notifications</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  NGOs, orphanages, old age homes, and community organizations receive real-time alerts about nearby available food.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Location-based matching ensures proximity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Time-sensitive alerts prevent food spoilage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Receivers can request pickup with one click</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step 3: Volunteer Pickup & Delivery */}
          <div>
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/3 flex justify-center">
                <div className="w-32 h-32 bg-gradient-to-br from-annam-primary to-annam-cta rounded-full flex items-center justify-center shadow-lg">
                  <Truck className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="md:w-2/3 bg-annam-bg-soft p-8 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 bg-annam-primary text-white rounded-full flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-annam-primary">Volunteers Coordinate Delivery</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Dedicated volunteers act as the bridge, coordinating pickup from donors and safe delivery to receivers.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Volunteers receive notification of matched requests</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Pickup and delivery coordination via platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-annam-secondary mt-0.5 flex-shrink-0" />
                    <span>Confirmation and feedback after successful delivery</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Timeline */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-annam-primary mb-12">Quick Visual Overview</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-annam-secondary transform -translate-x-1/2"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              <div className="flex items-center gap-4">
                <div className="flex-1 text-right pr-8 hidden md:block">
                  <h4 className="text-annam-primary mb-1">Food Posted</h4>
                  <p className="text-sm text-gray-600">Donor uploads details</p>
                </div>
                <div className="w-12 h-12 bg-annam-cta rounded-full flex items-center justify-center z-10 shadow-lg">
                  <Utensils className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 pl-8 md:hidden">
                  <h4 className="text-annam-primary mb-1">Food Posted</h4>
                  <p className="text-sm text-gray-600">Donor uploads details</p>
                </div>
                <div className="flex-1 pl-8 hidden md:block"></div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1 text-right pr-8 hidden md:block"></div>
                <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center z-10 shadow-lg">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 pl-8">
                  <h4 className="text-annam-primary mb-1">Alert Sent</h4>
                  <p className="text-sm text-gray-600">Receivers notified instantly</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1 text-right pr-8 hidden md:block">
                  <h4 className="text-annam-primary mb-1">Request Accepted</h4>
                  <p className="text-sm text-gray-600">Receiver confirms need</p>
                </div>
                <div className="w-12 h-12 bg-annam-primary rounded-full flex items-center justify-center z-10 shadow-lg">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 pl-8 md:hidden">
                  <h4 className="text-annam-primary mb-1">Request Accepted</h4>
                  <p className="text-sm text-gray-600">Receiver confirms need</p>
                </div>
                <div className="flex-1 pl-8 hidden md:block"></div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1 text-right pr-8 hidden md:block"></div>
                <div className="w-12 h-12 bg-annam-cta rounded-full flex items-center justify-center z-10 shadow-lg">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 pl-8">
                  <h4 className="text-annam-primary mb-1">Food Delivered</h4>
                  <p className="text-sm text-gray-600">Volunteer completes delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
