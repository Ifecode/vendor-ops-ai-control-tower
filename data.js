export const INITIAL_VENDORS = [
  {
    id: "v-pl",
    code: "EOR-PL-01",
    name: "Vistula Payroll & Employer Services",
    region: "Poland (EMEA)",
    type: "EOR Partner",
    stage: "Live",
    slaScore: 98,
    dpaSigned: true,
    payrollCutoffUpdated: true,
    slaAddendumValid: true,
    escalationContactSet: true,
    playbookCurrent: true,
    renewalDate: "2027-03-18",
    owner: "Ifeoluwa A."
  },
  {
    id: "v-es",
    code: "EOR-ES-02",
    name: "Iberia People Operations SL",
    region: "Spain (EMEA)",
    type: "EOR Partner",
    stage: "Live",
    slaScore: 91,
    dpaSigned: true,
    payrollCutoffUpdated: false,
    slaAddendumValid: true,
    escalationContactSet: true,
    playbookCurrent: true,
    renewalDate: "2027-01-20",
    owner: "Ifeoluwa A."
  },
  {
    id: "v-ro",
    code: "EOR-RO-03",
    name: "Danube Compliance & Employment SRL",
    region: "Romania (EMEA)",
    type: "EOR Partner",
    stage: "Legal & DPA",
    slaScore: 86,
    dpaSigned: false,
    payrollCutoffUpdated: true,
    slaAddendumValid: true,
    escalationContactSet: false,
    playbookCurrent: false,
    renewalDate: "2027-02-05",
    owner: "Elena M."
  },
  {
    id: "v-pt",
    code: "BEN-PT-04",
    name: "Tagus Group Health & Benefits",
    region: "Portugal (EMEA)",
    type: "Benefits Provider",
    stage: "Renewal",
    slaScore: 94,
    dpaSigned: true,
    payrollCutoffUpdated: true,
    slaAddendumValid: false,
    escalationContactSet: true,
    playbookCurrent: true,
    renewalDate: "2027-01-08",
    owner: "Ifeoluwa A."
  },
  {
    id: "v-uk",
    code: "EOR-UK-05",
    name: "Thames Employer & Statutory Payroll",
    region: "United Kingdom (EMEA)",
    type: "EOR Partner",
    stage: "Live",
    slaScore: 99,
    dpaSigned: true,
    payrollCutoffUpdated: true,
    slaAddendumValid: true,
    escalationContactSet: true,
    playbookCurrent: true,
    renewalDate: "2027-06-12",
    owner: "David K."
  },
  {
    id: "v-de",
    code: "BEN-DE-06",
    name: "Rhein Occupational Benefits GmbH",
    region: "Germany (EMEA)",
    type: "Benefits Provider",
    stage: "Migration",
    slaScore: 84,
    dpaSigned: true,
    payrollCutoffUpdated: false,
    slaAddendumValid: false,
    escalationContactSet: true,
    playbookCurrent: false,
    renewalDate: "2027-01-29",
    owner: "Elena M."
  },
  {
    id: "v-ng",
    code: "EOR-NG-07",
    name: "Atlantic Meridian Employer Hub",
    region: "Nigeria (Africa / EMEA)",
    type: "EOR Partner",
    stage: "Live",
    slaScore: 97,
    dpaSigned: true,
    payrollCutoffUpdated: true,
    slaAddendumValid: true,
    escalationContactSet: true,
    playbookCurrent: true,
    renewalDate: "2027-04-22",
    owner: "Ifeoluwa A."
  },
  {
    id: "v-ke",
    code: "EOR-KE-08",
    name: "Savanna Statutory Workforce Ltd",
    region: "Kenya (Africa / EMEA)",
    type: "EOR Partner",
    stage: "Onboarding",
    slaScore: 90,
    dpaSigned: true,
    payrollCutoffUpdated: true,
    slaAddendumValid: true,
    escalationContactSet: false,
    playbookCurrent: false,
    renewalDate: "2027-05-14",
    owner: "David K."
  }
];

export const PLAYBOOKS = {
  onboarding: {
    label: "New Partner Onboarding",
    summary: "End-to-end operational readiness for new EOR partners and Benefits providers.",
    steps: [
      { id: "ob-1", label: "Verify GDPR / local Data Processing Addendum (DPA) signed with Legal", owner: "Legal & VRM", done: true },
      { id: "ob-2", label: "Lock monthly payroll cutoff dates, 13th-month rules, and FX wire windows", owner: "Vendor Ops", done: true },
      { id: "ob-3", label: "Configure Zendesk partner macro tags, SLA timers, and L2 escalation contacts", owner: "Global Employment", done: true },
      { id: "ob-4", label: "Run automated platform data schema validation on partner banking and statutory IDs", owner: "Vendor Ops", done: false },
      { id: "ob-5", label: "Complete dry-run test onboarding & offboarding checklist with partner coordinator", owner: "Vendor Ops", done: false },
      { id: "ob-6", label: "Publish country SOP card in Process Library and sign off readiness gate", owner: "VRM Lead", done: false }
    ]
  },
  renewal: {
    label: "Annual Partner Renewal",
    summary: "SLA scorecard audit, contract addendum refresh, and pricing alignment ahead of renewal.",
    steps: [
      { id: "rn-1", label: "Pull 12-month Zendesk ticket volume, SLA breach rate, and escalation log", owner: "Vendor Ops", done: true },
      { id: "rn-2", label: "Review statutory fee changes and per-employee-per-month (PEPM) tiers with Finance", owner: "VRM & Finance", done: true },
      { id: "rn-3", label: "Regenerate signed SLA Addendum and refresh automated quality checks", owner: "Legal", done: false },
      { id: "rn-4", label: "Audit active team member headcount on partner roster vs. internal platform DB", owner: "Vendor Ops", done: false },
      { id: "rn-5", label: "Conduct QBR alignment call on repeat ticket root causes", owner: "VRM", done: false },
      { id: "rn-6", label: "Archive signed renewal packet and log post-renewal playbook updates", owner: "Vendor Ops", done: false }
    ]
  },
  launch: {
    label: "Country Launch Readiness",
    summary: "Operational checklist before opening customer hiring in a new EOR country.",
    steps: [
      { id: "ln-1", label: "Validate statutory benefits, notice periods, and probation terms with local counsel", owner: "Legal", done: true },
      { id: "ln-2", label: "Build employment contract templates and compliance guardrails", owner: "Global Employment", done: true },
      { id: "ln-3", label: "Test Zendesk ticket routing rules for new country ISO code", owner: "Vendor Ops", done: false },
      { id: "ln-4", label: "Confirm dual escalation contacts across primary payroll and statutory filings", owner: "Vendor Ops", done: false },
      { id: "ln-5", label: "Publish partner runbook and run pre-launch AI workflow check", owner: "Vendor Ops", done: false },
      { id: "ln-6", label: "Hold Go/No-Go sign-off with VRM, Legal, and Payroll Ops", owner: "Senior Manager VRM", done: false }
    ]
  },
  migration: {
    label: "EOR Partner Migration",
    summary: "Zero-gap transfer of active team members between legacy and strategic EOR partners.",
    steps: [
      { id: "mg-1", label: "Export clean active worker census and validate benefits continuity dates", owner: "Vendor Ops", done: true },
      { id: "mg-2", label: "Coordinate statutory resignation/rehire notices cleanly with Legal", owner: "Legal & VRM", done: true },
      { id: "mg-3", label: "Schedule cutover blackout freeze on platform vendor fields", owner: "BizOps", done: false },
      { id: "mg-4", label: "Verify first live payroll run output from incoming partner against shadow run", owner: "Payroll & Vendor Ops", done: false },
      { id: "mg-5", label: "Close legacy partner Zendesk queues and revoke API/portal credentials", owner: "Vendor Ops", done: false },
      { id: "mg-6", label: "Update migration playbook with lessons learned and close Decision Log entry", owner: "Vendor Ops", done: false }
    ]
  }
};

export const INITIAL_AI_WORKFLOWS = [
  {
    id: "ai-1",
    name: "Zendesk Vendor Escalation Auto-Triage & Tagging",
    area: "Ticketing & Routing",
    complianceRisk: "Low",
    dataSensitivity: "Draft Only",
    reversibility: "Easy",
    baselineHoursMo: 24,
    hoursSavedMo: 18,
    errorBeforePct: 14,
    errorAfterPct: 4,
    decision: "Scale",
    guardrail: "Auto-applies Zendesk country/partner tags and drafts priority; human agent confirms P1 customer replies."
  },
  {
    id: "ai-2",
    name: "Weekly Partner SLA & Cutoff Anomaly Digest",
    area: "Data Quality & SLA",
    complianceRisk: "Low",
    dataSensitivity: "Read-Only",
    reversibility: "Easy",
    baselineHoursMo: 10,
    hoursSavedMo: 8.5,
    errorBeforePct: 11,
    errorAfterPct: 2,
    decision: "Scale",
    guardrail: "Runs unattended every Monday morning over read-only metrics and flags partners missing cutoff dates."
  },
  {
    id: "ai-3",
    name: "Partner Onboarding SOP & Playbook Drafter",
    area: "Vendor Onboarding",
    complianceRisk: "Medium",
    dataSensitivity: "Draft Only",
    reversibility: "Easy",
    baselineHoursMo: 16,
    hoursSavedMo: 11,
    errorBeforePct: 18,
    errorAfterPct: 6,
    decision: "Scale",
    guardrail: "AI compiles initial country playbook draft from partner questionnaires; VRM reviews statutory accuracy."
  },
  {
    id: "ai-4",
    name: "In-Country DPA & Statutory Clause Diff Assistant",
    area: "Compliance & Legal",
    complianceRisk: "High",
    dataSensitivity: "Draft Only",
    reversibility: "Hard",
    baselineHoursMo: 18,
    hoursSavedMo: 7.5,
    errorBeforePct: 12,
    errorAfterPct: 5,
    decision: "Scale",
    guardrail: "Strict Human-Led workflow: AI highlights clause deviations only; Legal counsel signs off every binding change."
  },
  {
    id: "ai-5",
    name: "Partner Renewal & Migration Comms Generator",
    area: "Partner Alignment",
    complianceRisk: "Medium",
    dataSensitivity: "Draft Only",
    reversibility: "Moderate",
    baselineHoursMo: 12,
    hoursSavedMo: 6,
    errorBeforePct: 15,
    errorAfterPct: 9,
    decision: "Iterate",
    guardrail: "Drafts partner notice packets for renewal windows; VRM checks effective dates before sending."
  },
  {
    id: "ai-6",
    name: "Legacy Unstructured PDF Invoice Line Scraper",
    area: "Billing & Data Entry",
    complianceRisk: "Medium",
    dataSensitivity: "Live Platform Write",
    reversibility: "Moderate",
    baselineHoursMo: 14,
    hoursSavedMo: 2.5,
    errorBeforePct: 10,
    errorAfterPct: 16,
    decision: "Retire",
    guardrail: "Flagged for retirement: higher rework on non-standard PDF layouts than structured CSV template intake."
  }
];

export const INITIAL_ESCALATIONS = [
  {
    id: "ZD-8142",
    vendorName: "Iberia People Operations SL",
    country: "Spain",
    summary: "February payroll cutoff timestamp mismatch caused late variable bonus inclusion",
    zendeskTag: "vendor_es_cutoff_mismatch",
    rootCause: "Missing Cutoff SOP",
    severity: "High",
    remediationType: "Tooling / Automation",
    status: "Open",
    hoursLost: 4.5
  },
  {
    id: "ZD-8143",
    vendorName: "Danube Compliance & Employment SRL",
    country: "Romania",
    summary: "Updated GDPR sub-processor contact bounced during statutory onboarding escalation",
    zendeskTag: "vendor_ro_dpa_contact",
    rootCause: "Vendor Data Mismatch",
    severity: "High",
    remediationType: "SOP Update",
    status: "Open",
    hoursLost: 3.5
  },
  {
    id: "ZD-8144",
    vendorName: "Tagus Group Health & Benefits",
    country: "Portugal",
    summary: "Dependent enrollment ticket routed to Payroll queue instead of Benefits Partner group",
    zendeskTag: "zd_routing_benefits_pt",
    rootCause: "Zendesk Routing Gap",
    severity: "Medium",
    remediationType: "Tooling / Automation",
    status: "Fixed",
    hoursLost: 2.0
  },
  {
    id: "ZD-8145",
    vendorName: "Rhein Occupational Benefits GmbH",
    country: "Germany",
    summary: "Migration census exported legacy pension code before partner addendum update",
    zendeskTag: "vendor_de_migration_schema",
    rootCause: "Vendor Data Mismatch",
    severity: "High",
    remediationType: "Tooling / Automation",
    status: "Open",
    hoursLost: 5.0
  },
  {
    id: "ZD-8146",
    vendorName: "Iberia People Operations SL",
    country: "Spain",
    summary: "Partner coordinator missed 24h SLA window on statutory sick-leave certificate upload",
    zendeskTag: "vendor_es_sla_miss",
    rootCause: "Partner SLA Miss",
    severity: "Medium",
    remediationType: "Partner Training",
    status: "Open",
    hoursLost: 3.0
  },
  {
    id: "ZD-8147",
    vendorName: "Savanna Statutory Workforce Ltd",
    country: "Kenya",
    summary: "Onboarding checklist missing NSSF / NHIF secondary escalation owner in platform DB",
    zendeskTag: "vendor_ke_onboarding_gap",
    rootCause: "Missing Cutoff SOP",
    severity: "Medium",
    remediationType: "SOP Update",
    status: "Open",
    hoursLost: 2.5
  },
  {
    id: "ZD-8148",
    vendorName: "Vistula Payroll & Employer Services",
    country: "Poland",
    summary: "PIT-11 statutory tax summary request resolved cleanly with updated macro",
    zendeskTag: "vendor_pl_tax_inquiry",
    rootCause: "Zendesk Routing Gap",
    severity: "Low",
    remediationType: "Tooling / Automation",
    status: "Fixed",
    hoursLost: 1.0
  },
  {
    id: "ZD-8149",
    vendorName: "Thames Employer & Statutory Payroll",
    country: "United Kingdom",
    summary: "P45 offboarding packet confirmation automated via Zendesk webhook",
    zendeskTag: "vendor_uk_offboarding",
    rootCause: "Partner SLA Miss",
    severity: "Low",
    remediationType: "Partner Training",
    status: "Fixed",
    hoursLost: 1.5
  }
];

export const INITIAL_DECISIONS = [
  {
    id: "dec-1",
    date: "2026-12-08",
    title: "Enforce 3-tier HITL guardrails on all live platform vendor writes",
    rationale: "Any automation mutating partner bank details, DPA dates, or payroll cutoffs must require explicit VRM or Legal approval prior to commit."
  },
  {
    id: "dec-2",
    date: "2026-12-06",
    title: "Retire static PDF invoice scraper in favor of partner CSV intake",
    rationale: "Error rate rose from 10% to 16% on scanned vendor invoices; structured CSV upload eliminates manual rework."
  },
  {
    id: "dec-3",
    date: "2026-12-03",
    title: "Standardize Zendesk vendor_* macro naming for Benefits vs. EOR cases",
    rationale: "Separated Portugal and Germany benefits cases from payroll queues, cutting misrouted handoffs."
  }
];
