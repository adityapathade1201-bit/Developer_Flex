import Image from "next/image";
import type { ProjectRecord } from "../data/projects";

type PreviewSpec = {
  badge: string;
  barTitle: string;
  headline: string;
  metrics: { label: string; value: string }[];
  rows: string[];
  accent: "forest" | "brass" | "terracotta" | "navy";
};

const previewByTitle: Record<string, PreviewSpec> = {
  Saksham: {
    badge: "Interface Mockup",
    barTitle: "saksham // citizen-guide",
    headline: "Assisted Service Workflow",
    metrics: [
      { label: "Storage", value: "Local-only" },
      { label: "Flow", value: "Step 2 / 4" },
      { label: "Mode", value: "Guided Chat" },
    ],
    rows: [
      "Document checklist verified for application",
      "Conversational prompt -> form field mapping",
      "Zero external tracking; browser-local state",
    ],
    accent: "forest",
  },
  "AutoBiz AI": {
    badge: "Prototype UI Mockup",
    barTitle: "autobiz-ai // sme-agents",
    headline: "SME Analytics & Agent Desk",
    metrics: [
      { label: "Agents", value: "LangGraph" },
      { label: "Channel", value: "Chat UI" },
      { label: "Backend", value: "FastAPI" },
    ],
    rows: [
      "Daily ledger & inquiry summary panel",
      "WhatsApp-style customer reply composer",
      "Automated task routing across SME workflows",
    ],
    accent: "brass",
  },
  "TriageFlow AI": {
    badge: "Simulation UI Mockup",
    barTitle: "triageflow // simulation",
    headline: "Adaptive Triage Decision Support",
    metrics: [
      { label: "Scope", value: "Simulation" },
      { label: "Check", value: "Contradiction" },
      { label: "Charts", value: "Recharts" },
    ],
    rows: [
      "Dynamic symptom intake -> risk reassessment",
      "Contradiction flag raised on conflicting inputs",
      "Simulated priority queue routing (non-clinical)",
    ],
    accent: "terracotta",
  },
  "Pothole Detection": {
    badge: "Academic MVP Mockup",
    barTitle: "road-inspect // yolo-cv",
    headline: "Road-Surface Inspection Dashboard",
    metrics: [
      { label: "Detector", value: "YOLO + CV" },
      { label: "Store", value: "SQLite" },
      { label: "UI", value: "Streamlit" },
    ],
    rows: [
      "Bounding-box frame inspection & severity tag",
      "Geotagged surface report queue",
      "Requires trained weights for live inference",
    ],
    accent: "navy",
  },
  NetPulse: {
    badge: "Simulator UI Preview",
    barTitle: "netpulse // tcp-lab",
    headline: "Network Topology & Congestion Lab",
    metrics: [
      { label: "Lab", value: "Reno vs CUBIC" },
      { label: "Engine", value: "FastAPI" },
      { label: "Advisor", value: "Rule-based" },
    ],
    rows: [
      "Live packet-level node & link topology view",
      "Congestion window & throughput comparison",
      "Interactive queue drop & latency diagnostics",
    ],
    accent: "navy",
  },
  SolarSquare: {
    badge: "Estimator UI Preview",
    barTitle: "solarsquare // rooftop",
    headline: "Residential Solar & Subsidy Estimator",
    metrics: [
      { label: "Sizing", value: "Bill-based" },
      { label: "Target", value: "Web + Mobile" },
      { label: "DB", value: "MongoDB" },
    ],
    rows: [
      "Monthly electricity bill -> kW system sizing",
      "Estimated subsidy & rooftop suitability check",
      "Survey & field test-kit inquiry workflow",
    ],
    accent: "brass",
  },
  "SafeTemp / HeatWatch": {
    badge: "Alert Platform Preview",
    barTitle: "safetemp // heatwatch",
    headline: "Thermal-Risk & Alert Dispatch",
    metrics: [
      { label: "Alerts", value: "FCM Push" },
      { label: "Data", value: "Supabase" },
      { label: "App", value: "Capacitor" },
    ],
    rows: [
      "Localized thermal-risk threshold monitor",
      "Multi-channel alert dispatch pipeline",
      "HeatWatch / RescueNET companion source",
    ],
    accent: "terracotta",
  },
};

export function ProjectPreview({ project }: { project: ProjectRecord }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
      />
    );
  }

  const spec = previewByTitle[project.title] ?? {
    badge: "Interface Mockup",
    barTitle: project.title.toLowerCase().replace(/\s+/g, "-"),
    headline: project.title,
    metrics: project.technologies.slice(0, 3).map((tech, i) => ({
      label: `Stack 0${i + 1}`,
      value: tech,
    })),
    rows: [project.description],
    accent: "forest" as const,
  };

  return (
    <div className={`mockup-canvas mockup-${spec.accent}`} aria-label={`${project.title} interface preview`}>
      <div className="mockup-topbar">
        <div className="mockup-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span className="mockup-url">{spec.barTitle}</span>
        <span className="mockup-badge">{spec.badge}</span>
      </div>

      <div className="mockup-body">
        <p className="mockup-title">{spec.headline}</p>
        <div className="mockup-metrics">
          {spec.metrics.map((metric) => (
            <div className="mockup-metric" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
        <ul className="mockup-rows">
          {spec.rows.map((row) => (
            <li key={row}>{row}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
