export interface AgentInfo {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
  confidenceScore: number;
  tools: string[];
  memory: string[];
  planning: string[];
  reasoning: string[];
  communication: string;
  failureRecovery: string;
}

export interface VerificationStep {
  claim: string;
  verificationMethod: string;
  result: 'verified' | 'refuted' | 'uncertain';
  confidenceScore: number;
}

export interface AgentReasoning {
  agentId: string;
  agentName: string;
  role: string;
  thoughtProcess: string[];
  toolsCalled: string[];
  proposedActions: {
    action: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    targetTeam: string;
  }[];
  critique: string;
  verificationChain: VerificationStep[];
  confidence: number;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  location: string;
  category: 'crowd' | 'security' | 'medical' | 'transit' | 'sustainability' | 'weather';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  status: 'reported' | 'analysing' | 'coordinating' | 'dispatched' | 'resolved';
  reporter: string;
}

export interface SimulationState {
  stadiumName: string;
  occupancy: number;
  capacity: number;
  activeIncidents: Incident[];
  resolvedIncidentsCount: number;
  gateFlowRates: { [gate: string]: number }; // people/min
  activeVolunteers: number;
  volunteerDutyStatus: { active: number; idle: number; offline: number };
  weather: { temp: number; humidity: number; condition: string };
  transitDelays: { [line: string]: number }; // mins
  waterRefillLitres: number;
  energyGridSavingsKw: number;
}

export interface AgentMessage {
  id: string;
  agentId: string;
  agentName: string;
  avatar: string;
  color: string;
  message: string;
  timestamp: string;
  isSystem?: boolean;
}

export interface PresentationSlide {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  content: string[];
  visualType: 'grid' | 'chart' | 'table' | 'text' | 'architecture';
  stats?: { label: string; value: string; sub?: string }[];
}
