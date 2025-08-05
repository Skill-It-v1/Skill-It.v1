import Link from "next/link";
import { ArrowUpRight, Check, ChefHat, Search } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* Background gradient with cooking theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-orange-50 opacity-70" />

      <div className="relative pt-24 pb-32 sm:pt-32 sm:pb-40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <ChefHat className="w-16 h-16 text-yellow-500" />
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
                Skill-It:
              </span>{" "}
              Cook Up Your Next Skill
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Connect with expert Chefs for in-person skill lessons. From
              fitness to music, art to cooking - find your perfect learning
              recipe!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center px-8 py-4 text-white bg-yellow-500 rounded-lg hover:bg-yellow-600 transition-colors text-lg font-medium shadow-lg"
              >
                Start Learning
                <ArrowUpRight className="ml-2 w-5 h-5" />
              </Link>

              <Link
                href="#categories"
                className="inline-flex items-center px-8 py-4 text-gray-700 bg-white border-2 border-yellow-500 rounded-lg hover:bg-yellow-50 transition-colors text-lg font-medium"
              >
                Browse Categories
              </Link>
            </div>

            <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-yellow-500" />
                <span>Verified expert Chefs</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-yellow-500" />
                <span>In-person lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-yellow-500" />
                <span>Book instantly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
