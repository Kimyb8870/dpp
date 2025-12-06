"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative py-24 bg-slate-900">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-r from-blue-600 to-emerald-600 p-12 text-center overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready for EU Compliance?
            </h2>
            <p className="text-blue-100 max-w-xl mx-auto mb-8">
              Join 500+ companies already using DPP Cloud to meet Digital Product
              Passport requirements. Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-full font-medium transition-colors">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 border-2 border-white/30 hover:border-white/50 text-white px-8 py-4 rounded-full font-medium transition-colors">
                Schedule a Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
