import HeroSection from "@/components/hero";
import {
  statsData,
  featuresData,
  howItWorksData,
  testimonialsData,
} from "@/data/landing";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Stats */}
      <section className="bg-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {statsData.map((stat, index) => (
              <div key={index}>
                <h2 className="text-4xl font-bold text-blue-600">
                  {stat.value}
                </h2>
                <p className="mt-2 text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-14">
            Everything you need to manage your finances
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((feature, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="space-y-4 pt-4">
                  {feature.icon}

                  <h3 className="text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-14">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorksData.map((step, index) => (
              <Card
                key={index}
                className="p-8 text-center hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    {step.icon}
                  </div>

                  <h3 className="text-2xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
<section className="py-20">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-14">
      What Our Users Say
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {testimonialsData.map((testimonial, index) => (
        <Card
          key={index}
          className="hover:shadow-xl transition-all duration-300"
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-14 h-14 rounded-full"
              />

              <div>
                <h3 className="font-semibold">
                  {testimonial.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>

            <p className="text-gray-600 italic">
  {testimonial.quote}
</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>

{/* Call To Action */}
<section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-600">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-5xl font-bold text-white mb-6">
      Ready to Take Control of Your Finances?
    </h2>

    <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
      Join thousands of users managing their income, expenses, savings,
      and financial goals with AI-powered insights.
    </p>

    <a
      href="/dashboard"
      className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition"
    >
      Get Started Free
    </a>
  </div>
</section>

<footer className="bg-slate-900 py-10">
  <div className="container mx-auto px-4 text-center">
    <h3 className="text-2xl font-bold text-white mb-2">
      Fin<span className="text-blue-400">AI</span>
    </h3>

    <p className="text-gray-400">
      AI Powered Personal Finance Manager
    </p>

    <p className="text-gray-500 text-sm mt-4">
      © 2026 FinAI. Developed by Varshini.
    </p>
  </div>
</footer>
    </>
  );
}