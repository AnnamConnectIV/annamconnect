import { Target, Lightbulb, Users, Award } from 'lucide-react';

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-annam-primary to-annam-secondary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl mb-6">About AnnamConnect</h1>
          <p className="text-lg md:text-xl opacity-90">
            Building bridges between surplus food and hungry hearts
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-annam-bg-soft p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-10 h-10 text-annam-secondary" />
                <h2 className="text-annam-primary">Our Vision</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                A world where no one goes hungry while surplus food goes to waste. We envision communities where food security is achieved through collaboration, compassion, and efficient resource sharing.
              </p>
            </div>
            <div className="bg-annam-bg-soft p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-10 h-10 text-annam-secondary" />
                <h2 className="text-annam-primary">Our Mission</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To create a seamless platform that connects food donors with those in need, reducing food waste while addressing hunger. We empower volunteers to be the bridge that delivers hope and nourishment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-annam-primary mb-8">The Problem We're Solving</h2>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <p className="text-gray-700 mb-4 leading-relaxed">
              Every day, millions of tons of perfectly edible food go to waste from restaurants, events, caterers, and households. At the same time, countless people struggle with hunger and food insecurity.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              This paradox exists not because of scarcity, but due to the lack of an efficient connection between those with surplus food and those who need it most.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4 bg-annam-bg-soft rounded-lg">
                <div className="text-2xl text-annam-cta mb-2">40%</div>
                <p className="text-sm text-gray-600">Food wasted globally</p>
              </div>
              <div className="text-center p-4 bg-annam-bg-soft rounded-lg">
                <div className="text-2xl text-annam-cta mb-2">820M</div>
                <p className="text-sm text-gray-600">People facing hunger</p>
              </div>
              <div className="text-center p-4 bg-annam-bg-soft rounded-lg">
                <div className="text-2xl text-annam-cta mb-2">1.3B</div>
                <p className="text-sm text-gray-600">Tons of food lost yearly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-annam-primary mb-8">How AnnamConnect Makes a Difference</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start bg-annam-bg-soft p-6 rounded-xl">
              <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-annam-primary mb-2">Community-Driven Platform</h3>
                <p className="text-gray-700">
                  We connect donors, receivers, and volunteers in a trusted network where food reaches those in need quickly and efficiently.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-annam-bg-soft p-6 rounded-xl">
              <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-annam-primary mb-2">Real-Time Coordination</h3>
                <p className="text-gray-700">
                  Instant notifications and location-based matching ensure surplus food is distributed before it spoils, maximizing impact.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start bg-annam-bg-soft p-6 rounded-xl">
              <div className="w-12 h-12 bg-annam-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-annam-primary mb-2">Nonprofit Focused</h3>
                <p className="text-gray-700">
                  Built specifically to serve NGOs, orphanages, old age homes, and vulnerable communities with transparency and accountability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Values */}
      <section className="py-16 px-4 bg-annam-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-annam-primary mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-annam-primary mb-2">Compassion</h3>
              <p className="text-gray-600 text-sm">Caring for those in need</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-annam-primary mb-2">Trust</h3>
              <p className="text-gray-600 text-sm">Building reliable connections</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-annam-primary mb-2">Efficiency</h3>
              <p className="text-gray-600 text-sm">Quick food distribution</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-annam-primary mb-2">Community</h3>
              <p className="text-gray-600 text-sm">Stronger together</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
