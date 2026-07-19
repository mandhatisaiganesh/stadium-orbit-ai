# VANGUARD Ops: Cognitive Smart Stadium Operations Platform

## FIFA World Cup 2026 Smart Stadium Operations Framework
*Built for the Scale, Resiliency, and Logistics of the Largest Sporting Event in Human History*

VANGUARD Ops is a cognitive multi-agent operating system designed to handle the extreme logistics, ingress safety, and operational challenges of the FIFA World Cup 2026. Rather than a static dashboard or a passive chatbot, VANGUARD functions as an event-driven "Central Cognitive Engine" that coordinates specialized AI agents to solve stadium issues in 12 seconds instead of 12 minutes.

---

## 🌌 Complete Product Vision

VANGUARD's vision is **Cognitive Autonomy in Human Logistics**. Modern stadium operations are crippled by compartmentalized information silos: ticket scanners, HVAC, medical units, and transport operate independently. Under high stress, human coordination fails. 

VANGUARD aggregates these systems into a unified **Stadium Digital Twin**, orchestrating five specialized, autonomous AI agents that simulate physical impacts, self-critique proposed solutions, and coordinate on-ground volunteer squads via a high-availability, offline-first mesh network.

---

## 🤖 Multi-Agent Swarm & Cognitive Flow

VANGUARD deploys five collaborating AI agents, each initialized with distinct memories, tool access, and safety constraints:

1. **Crowd Intelligence Agent (CIA)**: Real-time queue modeling, biometric scanner throughput monitoring, and perimeter crowd density forecasting.
2. **Stadium Digital Twin Agent (SDT)**: Concourse structural pressure index calculations and dynamic crowd flow rerouting pathfinders.
3. **Volunteer Copilot Agent (VLC)**: On-ground volunteer coordination, task distribution, and offline BLE-mesh task replication.
4. **Emergency Medical Agent (EMA)**: Ambient thermal monitoring, Heat Stroke Risk Indexing (HSRI), hydration logistics, and triage bed availability checks.
5. **Security Operations Sentinel (SOS)**: CCTV video analytics threat level classification, containment border establishment, and evacuation lane preservation.

### The Self-Critique & Verification Loop (Chain-of-Verification)
To prevent AI hallucinations in high-stress lifecare scenarios, VANGUARD implements a strict **Chain-of-Verification (CoV)** workflow before any action is dispatched:
1. **Plan Formulation**: Agents use their tools to propose critical actions.
2. **Self-Critique**: Agents evaluate vulnerabilities (e.g., "Will dispatching medical buggies block North egress lanes?").
3. **Logical Verification**: Every claim is checked against live telemetry sensors (e.g., querying physical lane clearance).
4. **Task Dispatch**: Confirmed tasks are synchronized to field responders.

---

## 🏗️ System & Network Topology

```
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
```

---

## 💾 Relational Database Schema (PostgreSQL)

```sql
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
```

---

## 🚀 Execution & Verification Guide

### Local Development
To run Vanguard Ops locally on your system:
1. Ensure you have Node.js (v18+) and npm installed.
2. Clone the repository and run dependencies installation:
   ```bash
   npm install
   ```
3. Run the integrated full-stack server in development mode:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:3000` to interact with the Digital Twin, Swarm Simulator, and Volunteer Mobile Companion app!

### Cloud Run Deployment
VANGUARD is designed to compile to a standalone bundle with optimized filesystem read/writes for Docker cold-starts:
```bash
npm run build
npm start
```
This builds and launches the high-performance compiled server (`dist/server.cjs`), which uses TS type-stripping natively.
