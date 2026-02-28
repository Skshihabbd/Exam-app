"use client"; // এই লাইনটি অবশ্যই সবার উপরে থাকতে হবে

/* eslint-disable react/no-unescaped-entities */
import {
  Mail,
  Bell,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function Newsletter() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // আপনার সাবস্ক্রিপশন লজিক এখানে লিখুন
    console.log("Subscribed!");
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Newsletter Box */}
        <div className="relative bg-white border border-gray-200 rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:shadow-gray-100 transition-shadow duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center relative z-10">
            {/* Left Content */}
            <div className="p-10 md:p-16 lg:p-20">
              <div className="inline-flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full text-xs font-bold mb-8 uppercase tracking-widest">
                <Bell className="w-4 h-4" />
                Latest Updates
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight leading-[1.1]">
                Stay ahead with <br />
                <span className="text-red-600">expert-led</span> insights.
              </h2>

              <p className="text-gray-500 text-lg mb-10 leading-relaxed max-w-md">
                Join our community to receive weekly curriculum updates and
                exclusive
                <span className="text-black font-bold"> 10% discount </span> on
                new tracks.
              </p>

              {/* Form with onSubmit Handler */}
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-lg"
                onSubmit={handleSubmit}
              >
                <div className="flex-1 relative group">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors w-5 h-5" />
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-gray-900 placeholder:text-gray-400 font-medium outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-md hover:bg-red-600 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-gray-200"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="flex items-center gap-6 mt-8 text-gray-400 text-xs font-bold uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>One-click Unsubscribe</span>
                </div>
              </div>
            </div>

            {/* Right Visual Element */}
            <div className="bg-blue-600 hidden lg:flex items-center justify-center p-20 h-full relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-64 h-64 border-[1px] border-white rounded-full"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 border-[1px] border-white rounded-full"></div>
              </div>

              <div className="relative z-10 w-full max-w-sm">
                <div className="bg-white rounded-3xl p-8 shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <div className="h-3 w-32 bg-gray-100 rounded-full mb-2"></div>
                      <div className="h-2 w-20 bg-gray-50 rounded-full"></div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="h-2 w-full bg-gray-50 rounded-full"></div>
                    <div className="h-2 w-full bg-gray-50 rounded-full"></div>
                    <div className="h-2 w-3/4 bg-gray-50 rounded-full"></div>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full border-2 border-white bg-gray-200"
                        ></div>
                      ))}
                    </div>
                    <div className="h-8 w-24 bg-blue-600 rounded-xl"></div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Bell className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-sm">New Course Live!</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="py-10 border-b-4 border-gray-50 hover:border-blue-600 transition-colors">
            <p className="text-4xl font-bold text-gray-900 mb-1">150K+</p>
            <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
              Active Learners
            </p>
          </div>
          <div className="py-10 border-b-4 border-gray-50 hover:border-red-600 transition-colors">
            <p className="text-4xl font-bold text-gray-900 mb-1">Weekly</p>
            <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
              New Curriculum
            </p>
          </div>
          <div className="py-10 border-b-4 border-gray-50 hover:border-blue-600 transition-colors">
            <p className="text-4xl font-bold text-gray-900 mb-1">Free</p>
            <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
              Live Seminars
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
