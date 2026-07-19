import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini client if key is present
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Vanguard: Gemini SDK initialized successfully.");
    } else {
      console.warn("Vanguard: GEMINI_API_KEY is not defined. Falling back to High-Fidelity Local Simulation Mode.");
    }
  }
  return aiClient;
}

// Global simulation state in memory (for showcase purposes)
let currentSimulationState = {
  stadiumName: "Estadio Azteca - CDMX (FIFA 2026 Venue #12)",
  occupancy: 81420,
  capacity: 87523,
  activeIncidents: [
    {
      id: "inc-101",
      title: "Gate G Crowd Congestion Surge",
      description: "Gate G biometric scanners experiencing transient latency, leading to 250+ fans accumulating in queue. Back-up extending into concourse plaza.",
      location: "Gate G Plaza - North Sector",
      category: "crowd",
      severity: "high",
      timestamp: new Date().toISOString(),
      status: "analysing",
      reporter: "IoT Queue Depth Camera CC-94"
    }
  ],
  resolvedIncidentsCount: 14,
  gateFlowRates: {
    "Gate A": 142,
    "Gate B": 120,
    "Gate C": 135,
    "Gate D": 95,
    "Gate E": 110,
    "Gate G": 42 // Bottleneck!
  },
  activeVolunteers: 1850,
  volunteerDutyStatus: { active: 1420, idle: 310, offline: 120 },
  weather: { temp: 29, humidity: 62, condition: "Partly Cloudy / High Temp Warning" },
  transitDelays: {
    "Metro Line 2": 4,
    "Shuttle Route North": 12,
    "Stadium Light Rail": 0
  },
  waterRefillLitres: 48950,
  energyGridSavingsKw: 3120
};

// Return the current simulation state
app.get("/api/simulation/state", (req, res) => {
  res.json(currentSimulationState);
});

// Reset simulation or add a new incident
app.post("/api/simulation/trigger", (req, res) => {
  const { title, description, location, category, severity } = req.body;
  
  const newIncident = {
    id: `inc-${Math.floor(100 + Math.random() * 900)}`,
    title: title || "New Smart Sensor Trigger",
    description: description || "Anomaly detected in standard operations telemetry.",
    location: location || "Zone 3 Concourse",
    category: category || "crowd",
    severity: severity || "medium",
    timestamp: new Date().toISOString(),
    status: "reported",
    reporter: "Vanguard Sensor Node-" + Math.floor(100 + Math.random() * 900)
  };

  currentSimulationState.activeIncidents.unshift(newIncident as any);
  
  // Adjust telemetry based on the incident
  if (category === "crowd") {
    currentSimulationState.gateFlowRates["Gate G"] = Math.max(10, currentSimulationState.gateFlowRates["Gate G"] - 20);
  } else if (category === "weather") {
    currentSimulationState.weather.temp = 34;
    currentSimulationState.weather.condition = "Extreme Heat Advisory";
  }

  res.json({
    message: "Incident successfully injected into Stadium Digital Twin",
    incident: newIncident,
    state: currentSimulationState
  });
});

// Update incident status
app.post("/api/simulation/incident/update", (req, res) => {
  const { id, status } = req.body;
  const incident = currentSimulationState.activeIncidents.find(inc => inc.id === id);
  if (incident) {
    incident.status = status;
    if (status === "resolved") {
      currentSimulationState.activeIncidents = currentSimulationState.activeIncidents.filter(inc => inc.id !== id);
      currentSimulationState.resolvedIncidentsCount += 1;
      // Restore Gate G flow if resolved
      if (incident.category === "crowd") {
        currentSimulationState.gateFlowRates["Gate G"] = 125;
      }
    }
    res.json({ message: "Incident status updated", incident, state: currentSimulationState });
  } else {
    res.status(404).json({ error: "Incident not found" });
  }
});

// Multi-Agent reasoning engine
app.post("/api/agents/reason", async (req, res) => {
  const { incident } = req.body;
  if (!incident) {
    return res.status(400).json({ error: "Incident is required for reasoning flow" });
  }

  const ai = getGeminiClient();
  const prompt = `You are the central orchestration framework of VANGUARD Ops, an enterprise-grade Multi-Agent Smart Stadium Operations Platform for the FIFA World Cup 2026.
An incident has occurred in the stadium:
Title: "${incident.title}"
Category: "${incident.category}"
Severity: "${incident.severity}"
Location: "${incident.location}"
Description: "${incident.description}"

You must simulate the collaborative reasoning and planning flow of our 5 key Operations Agents:
1. "Crowd Intelligence Agent (CIA)" (Focuses on biometric gates, plaza ingress/egress, queuing mathematics, fan flows)
2. "Stadium Digital Twin Agent (SDT)" (Focuses on structural routing, space capacities, bottle-necks, fluid dynamics simulation)
3. "Volunteer Copilot Agent (VLC)" (Focuses on field operations, distributing multilingual volunteers, offline-first sync tasks)
4. "Emergency Medical Agent (EMA)" (Focuses on heat triage, emergency vehicles routing, medical stations, hydration logistics)
5. "Security Operations Sentinel (SOS)" (Focuses on physical risk parameters, threat classification, containing escalations, evacuation lanes)

For EACH of these 5 agents, generate a complete operational analysis including:
- A specific "thoughtProcess" detailing their analytical rationale for this incident.
- Tools called (e.g., QueueCapacityPlanner, ConcourseGridSimulator, VolunteerRadioDispatch, HeatTriageCoordinator, IngressThermalSensing).
- 2-3 specific proposed actions with priority levels and target team.
- A "critique" where they reflect on potential failure loops (e.g., dispatching volunteers might increase concourse blockages, calling medical trucks might block exit routes).
- A "verificationChain" demonstrating Chain-of-Verification. For each claim they make, state how it is verified.
- A confidence rating between 0.80 and 0.99.

Ensure the output is robust, professional, fully realistic, and contains zero placeholder or generic text. It must read like deep operational software.`;

  if (ai) {
    try {
      console.log(`Vanguard: Querying Gemini model gemini-3.5-flash for multi-agent reasoning on: ${incident.title}`);
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                agentId: { type: Type.STRING, description: "Unique identifier, e.g. cia, sdt, vlc, ema, sos" },
                agentName: { type: Type.STRING },
                role: { type: Type.STRING },
                thoughtProcess: { type: Type.ARRAY, items: { type: Type.STRING } },
                toolsCalled: { type: Type.ARRAY, items: { type: Type.STRING } },
                proposedActions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      action: { type: Type.STRING },
                      priority: { type: Type.STRING, description: "low, medium, high, critical" },
                      targetTeam: { type: Type.STRING }
                    },
                    required: ["action", "priority", "targetTeam"]
                  }
                },
                critique: { type: Type.STRING },
                verificationChain: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      claim: { type: Type.STRING },
                      verificationMethod: { type: Type.STRING },
                      result: { type: Type.STRING, description: "verified, refuted, uncertain" },
                      confidenceScore: { type: Type.NUMBER }
                    },
                    required: ["claim", "verificationMethod", "result", "confidenceScore"]
                  }
                },
                confidence: { type: Type.NUMBER }
              },
              required: ["agentId", "agentName", "role", "thoughtProcess", "toolsCalled", "proposedActions", "critique", "verificationChain", "confidence"]
            }
          }
        }
      });

      const responseText = response.text;
      if (responseText) {
        const reasoningData = JSON.parse(responseText.trim());
        return res.json({ source: "gemini-3.5-flash", reasoning: reasoningData });
      }
    } catch (error) {
      console.error("Vanguard: Gemini API call failed, using high-fidelity local simulator.", error);
    }
  }

  // High-Fidelity Local Simulation fallback if Gemini is missing or failed
  console.log("Vanguard: Returning pre-computed multi-agent reasoning from local fallback.");
  const localReasoning = getFallbackReasoning(incident);
  res.json({ source: "local-simulation-mode", reasoning: localReasoning });
});

// Fallback logic for high-fidelity multi-agent reasoning matching all potential categories
function getFallbackReasoning(incident: any) {
  const category = incident.category || "crowd";
  
  if (category === "crowd") {
    return [
      {
        agentId: "cia",
        agentName: "Crowd Intelligence Agent (CIA)",
        role: "Biometric Queue Flow Analyst",
        thoughtProcess: [
          "Detected queue rate decline at Gate G from 125 fans/min to 42 fans/min.",
          "Estimated fan count in North Plaza sector has exceeded 350, nearing safety threshold 1.5 people/m².",
          "Predicting biometric latency is caused by a hardware timeout in Gate G's scanner sub-modules."
        ],
        toolsCalled: ["QueueCapacityPlanner", "ScannerTelemetrySensor", "FanIngressModeler"],
        proposedActions: [
          { action: "Open reserve manual ticket scanning gates G7 and G8 immediately", priority: "critical", targetTeam: "Gate G Operations" },
          { action: "Throttle ticket scanning throughput at North Sector Ingress lines to distribute density", priority: "high", targetTeam: "Central Traffic Control" }
        ],
        critique: "Throttling tickets at the perimeter might delay ingress, causing outer perimeter blockages unless transport coordinates a delay in local shuttle drops.",
        verificationChain: [
          { claim: "Scanner lag is software-based rather than manual human bottleneck", verificationMethod: "Query scanner packet latency timers", result: "verified", confidenceScore: 0.95 },
          { claim: "Outer concourse has surplus density capacity", verificationMethod: "Run physical pixel-mesh density check from Camera CC-94", result: "verified", confidenceScore: 0.91 }
        ],
        confidence: 0.96
      },
      {
        agentId: "sdt",
        agentName: "Stadium Digital Twin Agent (SDT)",
        role: "Structural Fluid-Dynamics Simulator",
        thoughtProcess: [
          "Simulated physical concourse pressure under Gate G flow throttling conditions.",
          "Concourse Corridor 12 shows a flow velocity decrease of 45%.",
          "Alternative routes via Gate F are currently underutilized by 62%."
        ],
        toolsCalled: ["ConcourseGridSimulator", "CorridorPressureSensor", "DynamicPathFinder"],
        proposedActions: [
          { action: "Redirect 35% of arriving North Plaza fans toward Gate F via digital stadium screens", priority: "high", targetTeam: "Visual Signage Systems" },
          { action: "Adjust physical queue guide barriers to widen Gate G exit lane by 2 meters", priority: "medium", targetTeam: "Facilities Engineering" }
        ],
        critique: "Re-routing fans to Gate F requires instant visual updates; if fan compliance is below 20%, Gate F operations will remain idle while G continues to block.",
        verificationChain: [
          { claim: "Gate F has operational staffing ready for redirected flow", verificationMethod: "Check Gate F biometric scanner status & staffing roster", result: "verified", confidenceScore: 0.98 },
          { claim: "Digital signage is online and writable", verificationMethod: "Perform UDP ping to North Concourse display units", result: "verified", confidenceScore: 0.99 }
        ],
        confidence: 0.94
      },
      {
        agentId: "vlc",
        agentName: "Volunteer Copilot Agent (VLC)",
        role: "Distributed Force Coordinator",
        thoughtProcess: [
          "Identified 12 idle volunteers in Sector F and 8 in Central Concourse.",
          "Drafting offline-first tasks with Spanish and English linguistic capabilities matching fan profiles in North Plaza.",
          "Ensuring local device synchronization in case North Plaza RF noise limits cellular communication."
        ],
        toolsCalled: ["VolunteerRadioDispatch", "OfflineTaskSync", "LinguisticProfileMatcher"],
        proposedActions: [
          { action: "Dispatch 15 bilingual volunteers to Gate G to provide manual queuing guidance and physical water cups", priority: "high", targetTeam: "Volunteer Squad 4" },
          { action: "Push synchronized offline gate-map guides to volunteer handheld devices", priority: "medium", targetTeam: "Volunteer Hub" }
        ],
        critique: "Deploying volunteers directly into a highly congested area might increase physical blockage indexes if they do not position themselves at the perimeter edges.",
        verificationChain: [
          { claim: "Volunteers have active battery levels above 40%", verificationMethod: "Query volunteer mobile app state packets", result: "verified", confidenceScore: 0.92 },
          { claim: "RF interference is within sync tolerance", verificationMethod: "Analyze local mesh node RSSI telemetry", result: "uncertain", confidenceScore: 0.74 }
        ],
        confidence: 0.89
      },
      {
        agentId: "ema",
        agentName: "Emergency Medical Agent (EMA)",
        role: "Thermal and Heat Triage Sentinel",
        thoughtProcess: [
          "Ambient temperature is 29°C with high humidity. Queue exposure for over 20 minutes raises heat stroke risk indices by 34%.",
          "Medical Station 2 is located 90 meters from Gate G, currently showing 80% bed availability."
        ],
        toolsCalled: ["HeatTriageCoordinator", "ThermalSensingDrone", "MedicalBedsInventory"],
        proposedActions: [
          { action: "Pre-position 2 roaming medical trikes with cooling packs at the rear of Gate G queue", priority: "high", targetTeam: "Red Cross Medics" },
          { action: "Trigger cooling mist fans in the North Plaza overhead structures", priority: "medium", targetTeam: "Stadium HVAC Systems" }
        ],
        critique: "HVAC cooling mist fans might cause slippery tiles at the gate entrance if run at full capacity, potentially increasing slip hazards under rapid ingress.",
        verificationChain: [
          { claim: "Overhead mist valves are operational", verificationMethod: "Query mechanical water-pressure sensor node WS-03", result: "verified", confidenceScore: 0.95 },
          { claim: "Medical trikes have unobstructed lane access", verificationMethod: "Digital Twin corridor clearance path check", result: "verified", confidenceScore: 0.88 }
        ],
        confidence: 0.92
      },
      {
        agentId: "sos",
        agentName: "Security Operations Sentinel (SOS)",
        role: "Physical Security Risk Guardian",
        thoughtProcess: [
          "Queue density of 1.5 people/m² is stable but approaching risk threshold Alpha (2.0 people/m²).",
          "Evaluating queue behavior patterns; no active escalation indicators, but frustration indices are rising.",
          "Protecting exit lanes to ensure standard fire and emergency evacuation compliance."
        ],
        toolsCalled: ["SecurityCCTVAnalyzer", "EvacuationRouteMonitor", "ThreatMatrixEvaluator"],
        proposedActions: [
          { action: "Post 4 security stewards to secure the evacuation boundary lane near G-East", priority: "high", targetTeam: "Stadium Security Squad A" },
          { action: "Establish temporary barricade separation to prevent queue-jumping and lateral crowd pressure", priority: "medium", targetTeam: "Operations Support" }
        ],
        critique: "Adding physical barricades during active congestion might restrict lateral movement if a sudden panic or local evacuation is triggered.",
        verificationChain: [
          { claim: "Evacuation lanes are clear of physical materials", verificationMethod: "Analyze camera CC-88 spatial geometry indices", result: "verified", confidenceScore: 0.97 }
        ],
        confidence: 0.95
      }
    ];
  } else if (category === "medical") {
    return [
      {
        agentId: "ema",
        agentName: "Emergency Medical Agent (EMA)",
        role: "Thermal and Heat Triage Sentinel",
        thoughtProcess: [
          "High thermal indexes in Sector 4 are causing heat exhaustion alerts.",
          "Need to coordinate rapid cooling, fluid replenishment, and medical transport pathways.",
          "Ensuring Medical Station 4 triage beds are cleared for arriving fans."
        ],
        toolsCalled: ["HeatTriageCoordinator", "MedicalBedsInventory", "AmbulanceGPSRouting"],
        proposedActions: [
          { action: "Dispatch advanced life support (ALS) team to Sector 4 concourse bench area", priority: "critical", targetTeam: "Medical Team Alpha" },
          { action: "Redirect water distribution carts to establish a popup hydration node in Sector 4", priority: "high", targetTeam: "Hydration Logistics" }
        ],
        critique: "Rapid medical team deployment could face crowd resistance if concourse is not cleared by security operations.",
        verificationChain: [
          { claim: "Sector 4 has a clear path for medical cart access", verificationMethod: "Digital Twin corridor spatial scan", result: "verified", confidenceScore: 0.94 }
        ],
        confidence: 0.97
      },
      {
        agentId: "vlc",
        agentName: "Volunteer Copilot Agent (VLC)",
        role: "Distributed Force Coordinator",
        thoughtProcess: [
          "Need to alert nearest volunteers to escort fan family and manage crowd spacing around the medical area.",
          "Assigning language-proficient volunteers to assist with translation if needed."
        ],
        toolsCalled: ["VolunteerRadioDispatch", "LinguisticProfileMatcher"],
        proposedActions: [
          { action: "Assign 3 volunteers to assist the family and handle crowd redirection around the patient", priority: "high", targetTeam: "Volunteer Squad 2" }
        ],
        critique: "Ensuring volunteers don't attempt medical actions themselves; strict adherence to EMT handoff protocols is mandatory.",
        verificationChain: [
          { claim: "Volunteers have thermal hydration kits on hand", verificationMethod: "Roster checklist lookup", result: "verified", confidenceScore: 0.89 }
        ],
        confidence: 0.91
      },
      {
        agentId: "sos",
        agentName: "Security Operations Sentinel (SOS)",
        role: "Physical Security Risk Guardian",
        thoughtProcess: [
          "Managing physical perimeter to facilitate clean ingress/egress for the medical response buggy."
        ],
        toolsCalled: ["CCTVEventAssessor", "EvacuationRouteMonitor"],
        proposedActions: [
          { action: "Secure Corridor 15 path for medical cart routing", priority: "high", targetTeam: "Stadium Security Squad C" }
        ],
        critique: "Closing paths might trigger localized fan frustration if they are routed on longer detours.",
        verificationChain: [
          { claim: "Corridor 15 is free of mechanical obstacles", verificationMethod: "CCTV geometric check", result: "verified", confidenceScore: 0.98 }
        ],
        confidence: 0.94
      }
    ];
  } else {
    // Default general incident reasoning
    return [
      {
        agentId: "cia",
        agentName: "Crowd Intelligence Agent (CIA)",
        role: "General Operations Coordinator",
        thoughtProcess: [
          "Analyzing situational impact of the reported anomaly.",
          "Monitoring peripheral gates and crowd flows to check for secondary impacts."
        ],
        toolsCalled: ["FanIngressModeler", "TelemetryScanner"],
        proposedActions: [
          { action: "Dispatch local surveillance scan to confirm scale of the issue", priority: "medium", targetTeam: "Operations Control" }
        ],
        critique: "Relying purely on camera data might overlook mechanical anomalies; ground truth verification is required.",
        verificationChain: [
          { claim: "No secondary queue build-up is triggered", verificationMethod: "Check adjacent gate flow velocities", result: "verified", confidenceScore: 0.91 }
        ],
        confidence: 0.92
      },
      {
        agentId: "sdt",
        agentName: "Stadium Digital Twin Agent (SDT)",
        role: "Simulations Architect",
        thoughtProcess: [
          "Running impact simulation on overall stadium throughput.",
          "Verifying that structural egress rates remain fully compliant with FIFA Safety Code 10."
        ],
        toolsCalled: ["ConcourseGridSimulator"],
        proposedActions: [
          { action: "Monitor structural load coefficients in the affected sector", priority: "low", targetTeam: "Facilities Engineering" }
        ],
        critique: "Sensors may have up to a 5-second polling delay under active peak.",
        verificationChain: [
          { claim: "Structural sensors are online and calibrated", verificationMethod: "Sensor self-test query", result: "verified", confidenceScore: 0.96 }
        ],
        confidence: 0.94
      }
    ];
  }
}

// Start the express + vite server
async function startServer() {
  // Mount Vite middleware first in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vanguard: Running in development mode with Vite middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Vanguard: Running in production mode serving compiled static files.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Vanguard Ops Server is actively running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
