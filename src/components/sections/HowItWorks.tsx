"use client";

import { motion } from "framer-motion";
import { Upload, Database, QrCode, FileCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload Product Data",
    description:
      "Import your product information via API, CSV, or manual entry. Our system supports all major data formats and ERP integrations.",
  },
  {
    step: "02",
    icon: Database,
    title: "Enrich & Validate",
    description:
      "Our AI automatically validates and enriches your data, calculating carbon footprints and ensuring regulatory compliance.",
  },
  {
    step: "03",
    icon: QrCode,
    title: "Generate DPP",
    description:
      "Create unique Digital Product Passports with QR codes that link to comprehensive sustainability information.",
  },
  {
    step: "04",
    icon: FileCheck,
    title: "Comply & Report",
    description:
      "Generate automated compliance reports for EU regulations and share data with authorities seamlessly.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 bg-slate-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-sm font-medium tracking-wider uppercase">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            Get compliant in
            <span className="text-blue-400"> 4 simple steps</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative"
              >
                {/* Step Number */}
                <div className="relative z-10 w-12 h-12 mx-auto mb-6 bg-slate-950 border-2 border-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-blue-400 font-bold text-sm">{step.step}</span>
                </div>

                {/* Card */}
                <div className="bg-slate-950/50 border border-gray-800 rounded-2xl p-6 text-center hover:border-blue-500/30 transition-colors">
                  <div className="w-14 h-14 mx-auto bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-7 h-7 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
