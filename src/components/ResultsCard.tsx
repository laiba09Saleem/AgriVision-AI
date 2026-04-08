import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Shield, Droplets, Bug, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export interface PlantResult {
  plant_id: number;
  location: string;
  disease: string;
  confidence: number;
  description: string;
  cure: string[];
  prevention: string[];
  severity: "low" | "medium" | "high";
}

export interface FieldAnalysisResult {
  summary: string;
  total_plants_scanned: number;
  defective_count: number;
  plants: PlantResult[];
}

const severityConfig = {
  low: { label: "Low", className: "bg-success/10 text-success" },
  medium: { label: "Medium", className: "bg-warning/10 text-warning" },
  high: { label: "High", className: "bg-destructive/10 text-destructive" },
};

const PlantCard = ({ plant, index }: { plant: PlantResult; index: number }) => {
  const [expanded, setExpanded] = useState(index === 0);
  const sev = severityConfig[plant.severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
      className="rounded-xl border border-border bg-card overflow-hidden"
    >
      {/* Collapsible Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-destructive">#{plant.plant_id}</span>
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-sm text-card-foreground truncate">{plant.disease}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3 h-3 text-muted-foreground shrink-0" />
              <span className="text-xs text-muted-foreground truncate">{plant.location}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sev.className}`}>
            {sev.label}
          </span>
          {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </div>
      </button>

      {/* Expanded Content */}
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="px-4 pb-4 space-y-4"
        >
          <p className="text-sm text-card-foreground/80">{plant.description}</p>

          {/* Confidence bar */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-20 shrink-0">Confidence</span>
            <div className="flex-1 bg-secondary rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${plant.confidence}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full bg-primary"
              />
            </div>
            <span className="text-xs font-semibold text-foreground min-w-[40px] text-right">
              {plant.confidence}%
            </span>
          </div>

          {/* Cure */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Droplets className="w-3.5 h-3.5 text-primary" />
              <span className="font-display font-semibold text-card-foreground text-xs uppercase tracking-wide">Treatment</span>
            </div>
            <ul className="space-y-1.5">
              {plant.cure.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-card-foreground/80">
                  <CheckCircle2 className="w-3.5 h-3.5 text-success mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Prevention */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Shield className="w-3.5 h-3.5 text-accent" />
              <span className="font-display font-semibold text-card-foreground text-xs uppercase tracking-wide">Prevention</span>
            </div>
            <ul className="space-y-1.5">
              {plant.prevention.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-card-foreground/80">
                  <AlertTriangle className="w-3.5 h-3.5 text-warning mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

const ResultsCard = ({ result }: { result: FieldAnalysisResult }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Field Summary */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <Bug className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-base text-card-foreground">Field Analysis</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{result.summary}</p>
        <div className="flex gap-3">
          <div className="flex-1 rounded-lg bg-secondary/60 p-2.5 text-center">
            <p className="text-lg font-bold text-foreground">{result.total_plants_scanned}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Scanned</p>
          </div>
          <div className="flex-1 rounded-lg bg-destructive/10 p-2.5 text-center">
            <p className="text-lg font-bold text-destructive">{result.defective_count}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Defective</p>
          </div>
          <div className="flex-1 rounded-lg bg-success/10 p-2.5 text-center">
            <p className="text-lg font-bold text-success">
              {result.total_plants_scanned - result.defective_count}
            </p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Healthy</p>
          </div>
        </div>
      </div>

      {/* Individual Plant Cards */}
      {result.plants.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-foreground px-1">
            Defective Plants ({result.plants.length})
          </h4>
          {result.plants.map((plant, i) => (
            <PlantCard key={plant.plant_id} plant={plant} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default ResultsCard;
