import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import PricingCard from "@/components/pricing-card";
import Footer from "@/components/footer";
import { createClient } from "../../supabase/server";
import { ArrowUpRight, CheckCircle2, Zap, Shield, Users } from "lucide-react";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: plans, error } = await supabase.functions.invoke(
    "supabase-functions-get-plans",
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      <Hero />

      {/* Categories Section */}
      <section className="py-24 bg-white" id="categories">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Choose Your Learning Recipe
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover expert Chefs in various skill categories, ready to cook
              up your next learning adventure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Fitness",
                description: "Personal trainers & fitness coaches",
                color: "bg-red-100 text-red-600",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Music",
                description: "Instrument lessons & vocal coaching",
                color: "bg-blue-100 text-blue-600",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Art & Design",
                description: "Painting, drawing & creative skills",
                color: "bg-purple-100 text-purple-600",
              },
              {
                icon: <CheckCircle2 className="w-8 h-8" />,
                title: "Cooking",
                description: "Culinary arts & baking techniques",
                color: "bg-yellow-100 text-yellow-600",
              },
            ].map((category, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div
                  className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mb-6 mx-auto`}
                >
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {category.description}
                </p>
                <div className="mt-6 text-center">
                  <button className="text-yellow-600 hover:text-yellow-700 font-medium">
                    Browse Chefs →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-yellow-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1,000+</div>
              <div className="text-yellow-100">Expert Chefs</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-yellow-100">Skills Learned</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9★</div>
              <div className="text-yellow-100">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white" id="pricing">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the perfect plan for your needs. No hidden fees.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans?.map((item: any) => (
              <PricingCard key={item.id} item={item} user={user} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of Apprentices who've already discovered their
            perfect Chef and mastered new skills.
          </p>
          <a
            href="/dashboard"
            className="inline-flex items-center px-8 py-4 text-white bg-yellow-500 rounded-lg hover:bg-yellow-600 transition-colors text-lg font-medium shadow-lg"
          >
            Find Your Chef
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
