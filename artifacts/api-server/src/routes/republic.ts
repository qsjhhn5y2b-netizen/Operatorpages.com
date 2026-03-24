import { Router, type IRouter } from "express";
import {
  GetRepublicResponse,
  ListHousesResponse,
  ListOrgansResponse,
  GetSpineResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/republic", (_req, res) => {
  const data = GetRepublicResponse.parse({
    name: "The Republic",
    tagline: "Fast, clean, sovereign, and ready to deploy.",
    mythicConstant: "Crown → Spine → Organs → Houses → Engines → Interfaces",
    layers: ["Identity", "Constitution", "Law", "Cadence", "Mythic Constant"],
    cadence: "Generational continuity. No drift. No contamination.",
    law: "Everything downstream from the Crown. Nothing upstream.",
  });
  res.json(data);
});

router.get("/houses", (_req, res) => {
  const data = ListHousesResponse.parse([
    {
      id: "oil-blood-brotherhood",
      name: "Oil & Blood Brotherhood",
      sigil: "🜁",
      doctrine:
        "Sovereignty through sacrifice. The oldest House. Burns clean.",
      status: "active",
      cadence: "Quarterly Rites",
    },
    {
      id: "quiet-pan",
      name: "Quiet Pan",
      sigil: "🜂",
      doctrine:
        "Silence as signal. Operates below the noise floor. Precision only.",
      status: "active",
      cadence: "Silent Cadence",
    },
    {
      id: "livewire-tek",
      name: "Livewire Tek",
      sigil: "🜃",
      doctrine:
        "Signal tower. First to broadcast, last to fall. Infrastructure is law.",
      status: "active",
      cadence: "Continuous Signal",
    },
    {
      id: "future-house-alpha",
      name: "Future House — Alpha Charter",
      sigil: "🜄",
      doctrine: "Under charter. Constitutional purity enforced before ignition.",
      status: "charter",
      cadence: "Pending Ratification",
    },
  ]);
  res.json(data);
});

router.get("/organs", (_req, res) => {
  const data = ListOrgansResponse.parse([
    {
      id: "livewire-tek-organ",
      name: "Livewire Tek",
      role: "Signal Tower",
      description:
        "Broadcast infrastructure. Routes signal across all Houses without contamination.",
      status: "operational",
    },
    {
      id: "concierge-ai",
      name: "Concierge-AI",
      role: "Orchestration",
      description:
        "Cross-Republic orchestration engine. Coordinates workflows, routes intent, maintains cadence.",
      status: "operational",
    },
    {
      id: "ledger-validator",
      name: "Ledger Validator",
      role: "Truth Enforcement",
      description:
        "Audit and archive engine. No claim passes without validation. Truth is law.",
      status: "operational",
    },
    {
      id: "tenant-onboarding",
      name: "Tenant Onboarding",
      role: "Constitutional Purity",
      description:
        "Ensures every new House or tenant enters through the proper constitutional gate.",
      status: "operational",
    },
    {
      id: "ai-gateway-scaling",
      name: "AI Gateway Scaling",
      role: "Access Sovereignty",
      description:
        "Controls AI access routing and scales capacity while maintaining sovereign isolation.",
      status: "scaling",
    },
  ]);
  res.json(data);
});

router.get("/spine", (_req, res) => {
  const data = GetSpineResponse.parse({
    layers: [
      {
        level: 1,
        name: "Identity",
        description: "The Republic's marks, palettes, and sigils.",
        elements: ["Brand Marks", "Color Palettes", "Sigil System", "Type Law"],
      },
      {
        level: 2,
        name: "Constitution",
        description: "Oaths, laws, and rituals that govern the Republic.",
        elements: ["Sovereign Oaths", "House Laws", "Ritual Protocols", "Amendment Process"],
      },
      {
        level: 3,
        name: "Gateway",
        description: "Access control, routing, and isolation architecture.",
        elements: ["Access Rules", "Routing Table", "Isolation Zones", "Auth Protocols"],
      },
      {
        level: 4,
        name: "Core",
        description: "Engines, apps, and workflows that power the Republic.",
        elements: ["Execution Engines", "App Layer", "Workflow Runners", "Tool Registry"],
      },
      {
        level: 5,
        name: "Ledger",
        description: "Truth, audit, and archive — the unalterable record.",
        elements: ["Audit Log", "Truth Archive", "Version History", "Compliance Record"],
      },
    ],
  });
  res.json(data);
});

export default router;
