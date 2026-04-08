import { motion } from "framer-motion";
import { Leaf, ScanSearch, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-plant.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Lush green plants"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-6">
            <Leaf className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Plant Care</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight mb-5">
            Detect Plant Diseases <br />
            <span className="text-primary">Instantly</span>
          </h1>

          <p className="text-lg text-primary-foreground/70 mb-10 max-w-lg">
            Upload a photo of your plant leaf and our AI model will identify the disease
            and suggest the best treatment — in seconds.
          </p>

          <div className="flex flex-wrap gap-6">
            {[
              { icon: ScanSearch, text: "Computer Vision" },
              { icon: ShieldCheck, text: "Accurate Detection" },
              { icon: Leaf, text: "Cure Suggestions" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-primary-foreground/80">
                <Icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
