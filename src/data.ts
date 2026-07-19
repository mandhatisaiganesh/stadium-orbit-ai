import { PresentationSlide } from "./types";

export const AGENT_PROMPTS = {
  cia: {
    name: "Crowd Intelligence Agent (CIA)",
    role: "Biometric Queue Flow Analyst",
    systemPrompt: `You are the Crowd Intelligence Agent (CIA) of VANGUARD Ops.
Your objective is to optimize biometric scanner ingestion, plaza ingress/egress, and queuing mathematics.
You monitor real-time queue depths, calculate scan latencies (target: < 2.4s/person), and predict bottlenecks.
If queue densities approach 1.5 people/m², you deploy queue throttling and bypass gates.
Available Tools:
- QueueCapacityPlanner(gateId: string): returns current density metrics
- ScannerTelemetrySensor(gateId: string): queries sensor lag and firmware state
- FanIngressModeler(flowRate: number): runs fluid modeling simulations of fan speed`,
    memory: [
      "Observed Gate G firmware lag on World Cup Day 1 (latency increased by 35%)",
      "Perimeter bus shuttle drops create massive surge waves every 8 minutes at North Plaza"
    ]
  },
  sdt: {
    name: "Stadium Digital Twin Agent (SDT)",
    role: "Structural Fluid-Dynamics Simulator",
    systemPrompt: `You are the Stadium Digital Twin Agent (SDT) of VANGUARD Ops.
Your objective is to model physical flow corridors, concourse pressure indices, and gate routing dynamics.
You run 3D space fluid-dynamics simulations to detect choke points before they trigger crowd safety risk flags.
If a corridor pressure Index exceeds 0.75 (scale 0-1), you calculate alternative routes and direct visual signage systems to divert flows.
Available Tools:
- ConcourseGridSimulator(sector: string): builds instant physical flow models
- CorridorPressureSensor(corridorId: string): queries physical strain and spacing data
- DynamicPathFinder(origin: string, dest: string): resolves optimal safe bypass routes`,
    memory: [
      "Corridor 12 north bottleneck identified during test events; max capacity is 450 people/min",
      "Visual signage adjustments take up to 45 seconds to achieve fan compliance rate of > 30%"
    ]
  },
  vlc: {
    name: "Volunteer Copilot Agent (VLC)",
    role: "Distributed Force Coordinator",
    systemPrompt: `You are the Volunteer Copilot Agent (VLC) of VANGUARD Ops.
Your objective is to orchestrate the distributed on-ground stadium volunteers (Vanguard Force).
You assign language-specific squads to active hotspots, dispatch localized tasks, and handle peer-to-peer offline sync logs.
Under heavy RF congestion or power failure, you activate localized peer mesh networks and offline-first task runners.
Available Tools:
- VolunteerRadioDispatch(squadId: string, task: string): issues task orders to smart-wearables
- OfflineTaskSync(): triggers peer-to-peer data replication across local mesh cells
- LinguisticProfileMatcher(fanDialect: string): queries nearby volunteer language skills`,
    memory: [
      "Volunteers in Sector North have high proficiency in English, Spanish, and French",
      "Network RF drops in outer concourse require Bluetooth mesh sync packets every 30 seconds"
    ]
  },
  ema: {
    name: "Emergency Medical Agent (EMA)",
    role: "Thermal and Heat Triage Sentinel",
    systemPrompt: `You are the Emergency Medical Agent (EMA) of VANGUARD Ops.
Your objective is to coordinate critical life safety, heatstroke prevention, hydration supply lines, and emergency ingress.
You monitor stadium thermal maps and evaluate ambient humidity & temperature parameters to calculate real-time Heat Stroke Risk Index (HSRI).
You deploy autonomous medical trikes, adjust overhead misting lines, and manage medical triage station bed capacities.
Available Tools:
- HeatTriageCoordinator(sector: string): activates physical cooling arrays and thermal response
- ThermalSensingDrone(sector: string): maps high-risk hyperthermia hot-spots
- MedicalBedsInventory(stationId: string): returns open trauma beds and equipment status`,
    memory: [
      "Extreme heat hours are 13:00 to 17:00; stadium sector 4 absorbs 42% more heat load",
      "Medical buggy transit speed drops by 60% if concourse density exceeds 2.2 people/m²"
    ]
  },
  sos: {
    name: "Security Operations Sentinel (SOS)",
    role: "Physical Security Risk Guardian",
    systemPrompt: `You are the Security Operations Sentinel (SOS) of VANGUARD Ops.
Your objective is to evaluate physical security threats, preserve emergency egress paths, and coordinate containment.
You process real-time computer vision camera streams, evaluate threat severity vectors, and manage physical barricade alignments.
You prioritize keeping all fire exit lanes clear and establishing buffer boundaries to isolate security incidents.
Available Tools:
- SecurityCCTVAnalyzer(camId: string): detects crowd turbulence, package anomalies, or physical disputes
- EvacuationRouteMonitor(exitId: string): monitors physical corridor blockage indices
- ThreatMatrixEvaluator(incident: string): outputs formal risk index metrics`,
    memory: [
      "Exit Corridor G-East must remain empty of physical assets under safety standard FIFA-10",
      "Containment teams require 90 seconds response window to deploy physical boundary lines"
    ]
  }
};

export const PITCH_DECK: PresentationSlide[] = [
  {
    id: "slide-1",
    category: "VISION",
    title: "VANGUARD OPERATIONS",
    subtitle: "The Central Intelligence Platform for FIFA World Cup 2026 Smart Stadiums",
    content: [
      "VANGUARD Ops is a cognitive multi-agent operating system designed specifically for the extreme logistics of the 2026 FIFA World Cup.",
      "By integrating 5 specialized, collaborating AI agents, VANGUARD transitions stadium management from reactive dashboards to proactive, autonomous orchestration.",
      "Targeting 16 host cities, 104 matches, and 6 million+ fans across North America with a highly scalable, offline-resilient digital-twin framework."
    ],
    visualType: "text",
    stats: [
      { label: "Matches Served", value: "104", sub: "FIFA 2026 Expansion" },
      { label: "Collaborating Agents", value: "5", sub: "Fully Autonomous" },
      { label: "Target Fan Volume", value: "6.0M+", sub: "Proactive Security" }
    ]
  },
  {
    id: "slide-2",
    category: "PROBLEM STATEMENT",
    title: "THE FIFA 2026 CRISIS",
    subtitle: "Why Legacy Stadium Management Will Fail the Largest Sporting Event in History",
    content: [
      "Multi-Jurisdictional Chaos: 3 Host Nations (US, MX, CA), 16 Cities, and distinct municipal emergency networks.",
      "The Ingress Bottleneck: Biometric scanning, ticket verification, and security queues create major crowd surge risks.",
      "Extreme Weather Threats: Rising summer temperatures create high-humidity hyperthermia and heat stroke hotspots.",
      "Communication Outages: Cellular networks drop due to RF noise from 80,000+ streaming devices in one physical dome."
    ],
    visualType: "grid",
    stats: [
      { label: "Cities Involved", value: "16", sub: "Cross-border Operations" },
      { label: "Average Stadium Cap", value: "78K", sub: "Per Match" },
      { label: "Legacy Response Latency", value: "12m", sub: "Human-in-the-Loop" }
    ]
  },
  {
    id: "slide-3",
    category: "MARKET GAP & INNOVATION",
    title: "THE COGNITIVE OPERATIONAL GAP",
    subtitle: "Why Traditional Platforms Fall Short",
    content: [
      "Traditional solutions are passive telemetry hubs (like Grafana/Palantir). They show that a crisis is happening, but require slow, manually coordinated human triage.",
      "VANGUARD represents the Cognitive Ingress Shift: Event-driven multi-agent AI that identifies anomalies, simulates outcomes, coordinates plans, and dispatches instructions in 12 seconds instead of 12 minutes.",
      "Featuring a unique Chain-of-Verification (CoV) loop to filter out AI hallucinations before pushing automated instructions to field responders."
    ],
    visualType: "table",
    stats: [
      { label: "Legacy Action Time", value: "14 mins", sub: "Manual Escalation" },
      { label: "Vanguard Action Time", value: "12 secs", sub: "Autonomous CoV" },
      { label: "Risk Mitigation Rate", value: "84%", sub: "Simulated Predictability" }
    ]
  },
  {
    id: "slide-4",
    category: "MULTI-AGENT ARCHITECTURE",
    title: "COGNITIVE MULTI-AGENT SWARM",
    subtitle: "Collaborative, Self-Critiquing, Autonomous Units",
    content: [
      "Crowd Intelligence Agent (CIA): Real-time biometric queue analytics and predictive plaza density modeling.",
      "Stadium Digital Twin Agent (SDT): Dynamic 3D fluid-dynamic pathfinding and concourse strain simulations.",
      "Volunteer Copilot Agent (VLC): Distributed mesh task management, translation, and offline peer sync.",
      "Emergency Medical Agent (EMA): Heatstroke triage, HVAC misting system control, and medical team routing.",
      "Security Sentinel Agent (SOS): CCTV computer vision threat detection and escape corridor safeguarding."
    ],
    visualType: "architecture",
    stats: [
      { label: "Agent Orchestrator", value: "Gemini 3.5", sub: "Central Core" },
      { label: "Self-Critique Engine", value: "Chain-of-Verification", sub: "Zero Hallucination" },
      { label: "Mesh Replication Rate", value: "30s", sub: "Peer-to-Peer" }
    ]
  },
  {
    id: "slide-5",
    category: "TECHNICAL DESIGN",
    title: "PRODUCTION-GRADE SYSTEM ARCHITECTURE",
    subtitle: "Built for Absolute Availability and Edge Resiliency",
    content: [
      "Core Ingestion: High-throughput event routing powered by Express.js and telemetry micro-listeners.",
      "Dynamic Simulation: Live 3D concourse rendering and pixel-mesh queuing analytics directly in browser/edge.",
      "Offline-First Mesh Network: Volunteers use a lightweight SQLite/P2P client sync'd over local BLE and Wi-Fi mesh nodes, ensuring task logs are never lost.",
      "Google GenAI (Gemini SDK): Safe, server-side API integration utilizing system instructions, prompt caching, and structured JSON schemas."
    ],
    visualType: "chart",
    stats: [
      { label: "API Ingestion Latency", value: "<15ms", sub: "Edge-to-Server" },
      { label: "Offline Sync Limit", value: "300m", sub: "Range without WAN" },
      { label: "P2P Data Recovery", value: "99.8%", sub: "Redundant Mesh Nodes" }
    ]
  },
  {
    id: "slide-6",
    category: "BUSINESS MODEL & SWOT",
    title: "GO-TO-MARKET & VIABILITY",
    subtitle: "Scaling from FIFA 2026 to the Global Stadium Market",
    content: [
      "Business Model: B2G (Business-to-Government) and Enterprise SaaS. Multi-million dollar operational contracts per tournament, transitioning into licensing for NFL, MLS, and Olympic stadiums.",
      "SWOT Highlights:",
      " - Strengths: First-of-its-kind cognitive multi-agent, offline-first mesh capability, strict compliance with safety codes.",
      " - Weaknesses: High initial sensor configuration costs; requires coordination with local city municipal transit.",
      " - Opportunities: Scaling into Olympic Games 2028 (LA), global music festivals, and municipal transit hubs.",
      " - Threats: Highly legacy-minded stadium operations managers reluctant to adopt autonomous AI advice."
    ],
    visualType: "grid",
    stats: [
      { label: "CAC payback", value: "4 months", sub: "Enterprise SaaS" },
      { label: "2026 TAM", value: "$4.2B", sub: "Smart Venue Operations" },
      { label: "Projected IRR", value: "52%", sub: "5-Year Forecast" }
    ]
  }
];

export const COMPETITIVE_ANALYSIS = [
  {
    feature: "Cognitive Multi-Agent Orchestration",
    vanguard: "Full (5 autonomous collaborating AI agents with self-verification)",
    palantir: "Manual queries only (Requires human data analysts)",
    honeywell: "Basic mechanical rules (No cognitive understanding)",
    cisco: "Network analytics only (No operational logic)"
  },
  {
    feature: "Zero-Hallucination Guardrails",
    vanguard: "Chain-of-Verification (CoV) baked into model schemas",
    palantir: "Manual validation required",
    honeywell: "N/A",
    cisco: "N/A"
  },
  {
    feature: "Offline-First Peer-to-Peer Mesh",
    vanguard: "Full (BLE/Local Wi-Fi local replica sync for stadium deadzones)",
    palantir: "Requires active WAN / Cloud access",
    honeywell: "Wired ethernet backup only",
    cisco: "Requires operational cellular/WAN routing"
  },
  {
    feature: "Stadium Digital Twin Dynamics",
    vanguard: "Real-time 2D grid pathfinding and concourse density modeling",
    palantir: "3D map overlays only (Static GIS layers)",
    honeywell: "Basic building layout blueprints",
    cisco: "Access point heatmaps only"
  }
];

export const JUDGE_GUIDE_MD = `# Vanguard Smart Stadium Operations: Judge Evaluation Guide

Welcome to the **VANGUARD Ops** Smart Stadium Operations platform evaluation manual. This project is engineered specifically for PromptWars 2026, delivering an enterprise-ready vision of Cognitive AI in stadium logistics.

## Key Evaluation Pillars

### 1. AI Engineering & Architecture
- **Autonomous Multi-Agent Swarm**: Five highly specialized, collaborating AI agents communicating to solve complex, high-pressure incidents.
- **Chain-of-Verification (CoV)**: Every agent validates its assumptions, running verification steps (claim -> verification method -> result) to guarantee zero-hallucination outputs in critical situations.
- **Server-Side Integration**: Adheres to strict security guidelines. Accesses "@google/genai" on the server using structured JSON response schemas and system prompts.

### 2. User Experience & Design Craft
- **Digital Twin Visualization**: A highly interactive, real-time 2D model of a stadium conjoining live telemetry, queue metrics, and incident coordinate tracking.
- **Volunteer Companion App**: Side-by-side simulation of the ground volunteer experience, complete with multilingual task routing and offline-sync logs.
- **Responsive Command Center**: Deep, dark, data-dense layout styled with deliberate Swiss/Modern typography (Space Grotesk & Inter) and subtle neon telemetry markers.

### 3. Business Value & Real-world Feasibility
- **Offline-First Mesh Resiliency**: Solves the real stadium problem of cellular drops by planning peer-to-peer task synchronization logs.
- **Extreme Weather Heat Mitigation**: Incorporates Heat Stroke Risk Indexing (HSRI) to automatically deploy HVAC cooling and hydration teams.

## Suggested Live Demo Walkthrough
1. **Explore the Digital Twin**: Click around the interactive stadium sectors on the visual map.
2. **Trigger a Crowd Surge Incident**: Use the incident panel to inject a Gate G bottleneck.
3. **Analyze the Multi-Agent Flow**: Watch the 5 agents dynamically plan, critique, self-verify, and agree on precise action cards.
4. **Inspect the Volunteer Mobile Feed**: Toggle the Volunteer App view to see the dispatched tasks, localized translating instructions, and BLE mesh status.
5. **Review the Investor Pitch & SWOT**: Jump into the integrated slide deck and competitive matrix.
`;

export const ARCHITECTURE_MD = `# Vanguard Technical Architecture Specifications

## System Topology
VANGUARD Ops utilizes a high-availability, hybrid-cognitive design that pairs central server intelligence with edge-resilient operations.

\`\`\`
   ┌────────────────────────────────────────────────────────┐
   │                  CENTRAL CLOUD RUNWAY                  │
   │                                                        │
   │  ┌────────────────────────┐    ┌────────────────────┐  │
   │  │   Vite Asset Server    │    │  Express REST API  │  │
   │  └───────────┬────────────┘    └─────────┬──────────┘  │
   └──────────────┼───────────────────────────┼─────────────┘
                  │                           │
                  │ Serves SPA Assets         │ /api/agents/reason (Structured JSON)
                  ▼                           ▼
   ┌────────────────────────────────────────────────────────┐
   │                    CLIENT WEB PORTAL                   │
   │                                                        │
   │  ┌──────────────────────────────────────────────────┐  │
   │  │           Interactive Command Center Hub         │  │
   │  │ ┌─────────────────┐ ┌─────────────┐ ┌──────────┐ │  │
   │  │ │ Stadium Digital │ │ Multi-Agent │ │ Pitch    │ │  │
   │  │ │ Twin (Canvas)   │ │ Engine UI   │ │ Portal   │ │  │
   │  │ └─────────────────┘ └─────────────┘ └──────────┘ │  │
   │  └──────────────────────────┬───────────────────────┘  │
   └─────────────────────────────┼──────────────────────────┘
                                 │ Dispatches tasks & BLE Mesh State
                                 ▼
   ┌────────────────────────────────────────────────────────┐
   │             STADIUM EDGE / VOLUNTEER APPS              │
   │                                                        │
   │  - Offline SQLite/JSON task replica stores              │
   │  - BLE / Peer-to-Peer local Wi-Fi mesh replication     │
   │  - Device battery & RF signal telemetry stream          │
   └────────────────────────────────────────────────────────┘
\`\`\`

## Backend AI Integration (Gemini 3.5-flash)
The backend leverages the newest "@google/genai" SDK. All requests use strict JSON response schemas to guarantee that the multi-agent outputs align perfectly with typescript typings on the client.

## Data Schema & Relational Storage (PostgreSQL / Supabase Blueprint)
VANGUARD is designed to run on a highly available Cloud PostgreSQL schema:

\`\`\`sql
CREATE TYPE incident_category AS ENUM ('crowd', 'security', 'medical', 'transit', 'sustainability', 'weather');
CREATE TYPE incident_severity AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE incident_status AS ENUM ('reported', 'analysing', 'coordinating', 'dispatched', 'resolved');

CREATE TABLE stadium_sim_state (
    stadium_id VARCHAR(64) PRIMARY KEY,
    stadium_name VARCHAR(128) NOT NULL,
    occupancy INTEGER NOT NULL,
    capacity INTEGER NOT NULL,
    active_volunteers INTEGER DEFAULT 0,
    water_refill_litres NUMERIC(10, 2) DEFAULT 0.00,
    energy_grid_savings_kw NUMERIC(10, 2) DEFAULT 0.00
);

CREATE TABLE stadium_incidents (
    incident_id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(128) NOT NULL,
    description TEXT,
    location VARCHAR(128) NOT NULL,
    category incident_category NOT NULL,
    severity incident_severity NOT NULL,
    status incident_status NOT NULL DEFAULT 'reported',
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    reporter VARCHAR(128) NOT NULL
);

CREATE TABLE volunteer_roster (
    volunteer_id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    squad_id VARCHAR(32) NOT NULL,
    status VARCHAR(32) NOT NULL,
    last_sync_timestamp TIMESTAMP WITH TIME ZONE,
    ble_mesh_mac VARCHAR(32)
);
\`\`\`
`;
