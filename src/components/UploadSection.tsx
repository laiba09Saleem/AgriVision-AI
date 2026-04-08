import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Loader2, ImageIcon, ScanSearch, Eye, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ResultsCard, { type FieldAnalysisResult } from "./ResultsCard";

const UploadSection = () => {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<FieldAnalysisResult | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setFileName(file.name);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    },
    [handleFile]
  );

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);

    try {
      const { data, error } = await supabase.functions.invoke("detect-disease", {
        body: { imageBase64: image },
      });

      if (error) {
        console.error("Detection error:", error);
        toast.error("Detection failed. Please try again.");
        return;
      }

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setResult(data as FieldAnalysisResult);
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setFileName("");
    setResult(null);
  };

  return (
    <section id="upload" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
            <Eye className="w-3.5 h-3.5" />
            Computer Vision
            <span className="w-1 h-1 rounded-full bg-primary/40" />
            <Cpu className="w-3.5 h-3.5" />
            NLP
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Scan Your Field
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Upload a photo of your field or crop. Our CV model detects defective plants, and NLP provides diagnosis &amp; treatment for each.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          {/* Upload Area */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden ${
                dragOver
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-border hover:border-primary/50"
              } ${image ? "aspect-auto" : "aspect-square flex flex-col items-center justify-center"}`}
            >
              {image ? (
                <div className="relative">
                  <img src={image} alt="Uploaded field" className="w-full rounded-2xl" />
                  <button
                    onClick={handleReset}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-foreground/60 text-primary-foreground hover:bg-foreground/80 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center cursor-pointer w-full h-full p-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <ImageIcon className="w-8 h-8 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground mb-1">
                    Drop field image or click to browse
                  </p>
                  <p className="text-sm text-muted-foreground">
                    JPG, PNG up to 10MB
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {image && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center justify-between"
              >
                <span className="text-sm text-muted-foreground truncate max-w-[200px]">
                  {fileName}
                </span>
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Scanning...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Scan Field
                    </>
                  )}
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Results Area */}
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-6" />
                <p className="font-display font-semibold text-foreground">
                  CV scanning for defective plants...
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Detecting &amp; diagnosing with Gemini Vision
                </p>
              </motion.div>
            ) : result ? (
              <ResultsCard key="results" result={result} />
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                  <ScanSearch className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="font-display font-semibold text-foreground mb-1">
                  No scan results yet
                </p>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Upload a field photo to detect defective plants and get AI-powered diagnosis for each
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default UploadSection;
