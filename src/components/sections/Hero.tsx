"use client";

import { motion } from "framer-motion";
import { ArrowRight, QrCode, Shield, Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-4 sm:px-12 lg:px-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
            <QrCode className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">DPP Cloud</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-300 hover:text-white transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-sm text-gray-300 hover:text-white transition-colors">
            How it Works
          </a>
          <a href="#pricing" className="text-sm text-gray-300 hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#contact" className="text-sm text-gray-300 hover:text-white transition-colors">
            Contact
          </a>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors">
          Get Started
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm">
            <Shield className="w-4 h-4" />
            EU Digital Product Passport Ready
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
        >
          Digital Product Passport
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent">
            for EU Compliance
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-gray-400 leading-relaxed"
        >
          Streamline your EU compliance with our comprehensive Digital Product Passport solution.
          Track sustainability data, generate QR codes, and meet ESPR regulations effortlessly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-base font-medium transition-colors">
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white px-8 py-4 rounded-full text-base font-medium transition-colors">
            Book a Demo
          </button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16"
        >
          <div className="flex items-center gap-2 text-gray-400">
            <Shield className="w-5 h-5 text-emerald-500" />
            <span className="text-sm">GDPR Compliant</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Leaf className="w-5 h-5 text-emerald-500" />
            <span className="text-sm">ESPR Ready</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <QrCode className="w-5 h-5 text-emerald-500" />
            <span className="text-sm">GS1 Compatible</span>
          </div>
        </motion.div>

        {/* Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="relative mx-auto max-w-4xl rounded-2xl border border-gray-800 bg-gray-900/80 backdrop-blur-sm shadow-2xl overflow-hidden">
            {/* Browser Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-gray-900">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-gray-800 rounded-md px-3 py-1.5 text-xs text-gray-400 text-center">
                  app.dppcloud.eu/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="p-6 grid grid-cols-3 gap-4">
              {/* Stat Cards */}
              <div className="bg-gray-800/50 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Products Registered</p>
                <p className="text-2xl font-bold text-white mt-1">12,847</p>
                <p className="text-emerald-400 text-xs mt-1">+23% this month</p>
              </div>
              <div className="bg-gray-800/50 rounded-xl p-4">
                <p className="text-gray-400 text-sm">QR Codes Generated</p>
                <p className="text-2xl font-bold text-white mt-1">45,231</p>
                <p className="text-emerald-400 text-xs mt-1">+18% this month</p>
              </div>
              <div className="bg-gray-800/50 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Compliance Score</p>
                <p className="text-2xl font-bold text-white mt-1">98.5%</p>
                <p className="text-emerald-400 text-xs mt-1">Excellent</p>
              </div>

              {/* Product List Preview */}
              <div className="col-span-2 bg-gray-800/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-white font-medium">Recent Products</p>
                  <span className="text-blue-400 text-sm">View all</span>
                </div>
                <div className="space-y-2">
                  {["EV Battery Module A1", "Solar Panel SP-200", "Electric Motor EM-50"].map((product, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-700 rounded-md" />
                        <span className="text-gray-300 text-sm">{product}</span>
                      </div>
                      <span className="text-emerald-400 text-xs px-2 py-1 bg-emerald-500/10 rounded">Compliant</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* QR Preview */}
              <div className="bg-gray-800/50 rounded-xl p-4 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-900" />
                </div>
                <p className="text-gray-400 text-xs mt-2">Scan for DPP</p>
              </div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-transparent to-emerald-500/20 rounded-3xl blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
