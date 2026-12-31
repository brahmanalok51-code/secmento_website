import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function CtaBannerSection() {
  return (
    <section className="py-20" id="demo">
      <div className="max-w-[1120px] mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="border border-slate-100 rounded-[28px] p-10 sm:p-14 text-center shadow-[0_14px_40px_-22px_rgba(15,23,42,0.28)]"
          style={{ background: "linear-gradient(135deg, #eef6ff, #e3f0fd)" }}
        >
          <span className="inline-flex items-center gap-2 bg-white text-sky-600 font-bold text-[13px] px-3.5 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" /> Get started
          </span>
          <h2 className="text-[30px] sm:text-[33px] font-extrabold tracking-tight text-slate-900 mt-4">
            See SecMento on your own program
          </h2>
          <p className="text-[16.5px] text-slate-500 max-w-[540px] mx-auto mt-3 mb-7">
            Book a walkthrough and we&apos;ll show how your controls, vendors and
            audits come together in one workspace.
          </p>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <a
              href="/contact.html"
              className="inline-flex items-center gap-2 font-bold text-[15px] px-6 py-3.5 rounded-full bg-sky-600 text-white shadow-lg shadow-sky-600/30 hover:bg-sky-700 transition-all"
            >
              Book a 30 Minute Demo <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/contact.html"
              className="inline-flex items-center gap-2 font-bold text-[15px] px-6 py-3.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-slate-300 transition-all"
            >
              Talk to our Sales Team
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
