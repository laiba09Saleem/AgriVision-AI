import { motion } from "framer-motion";
import { Camera, Brain, Pill, Zap } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Snap & Upload",
    desc: "Take a photo of your plant leaf and upload it instantly.",
  },
  {
    icon: Brain,
    title: "AI Detection",
    desc: "Our pretrained CNN model identifies the disease accurately.",
  },
  {
    icon: Pill,
    title: "Get the Cure",
    desc: "Receive actionable treatment steps and prevention tips.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    desc: "Get disease analysis in seconds, no wait required.",
  },
];

const FeaturesSection = () => (
  <section className="py-20 bg-secondary/50">
    <div className="container mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-14"
      >
        How It Works
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <f.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
