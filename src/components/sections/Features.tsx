"use client";

import { motion } from "framer-motion";
import {
  QrCode,
  Database,
  Shield,
  BarChart3,
  Globe,
  Recycle,
  FileCheck,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: QrCode,
    title: "QR Code Generation",
    description:
      "Generate unique QR codes for each product linking to comprehensive digital passport data.",
  },
  {
    icon: Database,
    title: "Centralized Data Hub",
    description:
      "Store and manage all product sustainability data in one secure, accessible platform.",
  },
  {
    icon: Shield,
    title: "EU Compliance",
    description:
      "Fully compliant with ESPR, CBAM, and upcoming EU regulations for product sustainability.",
  },
  {
    icon: BarChart3,
    title: "Carbon Tracking",
    description:
      "Calculate and report carbon footprint across your entire product lifecycle.",
  },
  {
    icon: Globe,
    title: "Supply Chain Visibility",
    description:
      "Track materials and components from origin to final product with complete transparency.",
  },
  {
    icon: Recycle,
    title: "Circular Economy",
    description:
      "Enable product repair, reuse, and recycling with detailed material composition data.",
  },
  {
    icon: FileCheck,
    title: "Automated Reporting",
    description:
      "Generate compliance reports automatically for regulatory submissions.",
  },
  {
    icon: Zap,
    title: "API Integration",
    description:
      "Seamlessly integrate with your existing ERP, PLM, and supply chain systems.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-400 text-sm font-medium tracking-wider uppercase">
            Features
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            Everything you need for
            <br />
            <span className="text-emerald-400">EU Compliance</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Our comprehensive platform covers all aspects of Digital Product Passport
            requirements, from data collection to regulatory reporting.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
