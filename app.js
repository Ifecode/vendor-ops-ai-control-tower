import {
  INITIAL_VENDORS,
  PLAYBOOKS,
  INITIAL_AI_WORKFLOWS,
  INITIAL_ESCALATIONS,
  INITIAL_DECISIONS
} from "./data.js?v=2";

const STORAGE_KEY = "vendor_ops_control_tower_v1";

function cloneDefaults() {
  return {
    activeTab: "vendors",
    selectedPlaybook: "onboarding",
    lastAuditRunAt: null,
    vendors: structuredClone(INITIAL_VENDORS),
    playbooks: structuredClone(PLAYBOOKS),
    aiWorkflows: structuredClone(INITIAL_AI_WORKFLOWS),
    escalations: structuredClone(INITIAL_ESCALATIONS),
    decisions: structuredClone(INITIAL_DECISIONS)
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return {
      activeTab: ["vendors", "ai", "escalations", "guide"].includes(parsed.activeTab) ? parsed.activeTab : "vendors",
      selectedPlaybook: PLAYBOOKS[parsed.selectedPlaybook] ? parsed.selectedPlaybook : "onboarding",
      lastAuditRunAt: parsed.lastAuditRunAt || null,
      vendors: Array.isArray(parsed.vendors) ? parsed.vendors : structuredClone(INITIAL_VENDORS),
      playbooks: parsed.playbooks && parsed.playbooks.onboarding ? parsed.playbooks : structuredClone(PLAYBOOKS),
      aiWorkflows: Array.isArray(parsed.aiWorkflows) ? parsed.aiWorkflows : structuredClone(INITIAL_AI_WORKFLOWS),
      escalations: Array.isArray(parsed.escalations) ? parsed.escalations : structuredClone(INITIAL_ESCALATIONS),
      decisions: Array.isArray(parsed.decisions) ? parsed.decisions : structuredClone(INITIAL_DECISIONS)
    };
  } catch {
    return cloneDefaults();
  }
}

let state = loadState();

function persistState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore private mode storage limits
  }
}

const els = {
  tabs: {
    vendors: document.getElementById("tab-vendors"),
    ai: document.getElementById("tab-ai"),
    escalations: document.getElementById("tab-escalations"),
    guide: document.getElementById("tab-guide")
  },
  panels: {
    vendors: document.getElementById("panel-vendors"),
    ai: document.getElementById("panel-ai"),
    escalations: document.getElementById("panel-escalations"),
    guide: document.getElementById("panel-guide")
  },
  btnOpenGuide: document.getElementById("btn-open-guide"),
  statusToast: document.getElementById("status-toast"),

  // Vendors & Playbooks
  kpiLivePartners: document.getElementById("kpi-live-partners"),
  kpiDataHealth: document.getElementById("kpi-data-health"),
  kpiOpenDefects: document.getElementById("kpi-open-defects"),
  kpiAvgSla: document.getElementById("kpi-avg-sla"),
  btnRunAudit: document.getElementById("btn-run-audit"),
  auditSummaryLine: document.getElementById("audit-summary-line"),
  auditFindingsList: document.getElementById("audit-findings-list"),
  vendorSearch: document.getElementById("vendor-search"),
  vendorStageFilter: document.getElementById("vendor-stage-filter"),
  btnToggleAddVendor: document.getElementById("btn-toggle-add-vendor"),
  btnExportVendorsCsv: document.getElementById("btn-export-vendors-csv"),
  btnResetAll: document.getElementById("btn-reset-all"),
  vendorFormPanel: document.getElementById("vendor-form-panel"),
  vendorForm: document.getElementById("vendor-form"),
  vCode: document.getElementById("v-code"),
  vName: document.getElementById("v-name"),
  vRegion: document.getElementById("v-region"),
  vType: document.getElementById("v-type"),
  vStage: document.getElementById("v-stage"),
  vSla: document.getElementById("v-sla"),
  vRenewal: document.getElementById("v-renewal"),
  vOwner: document.getElementById("v-owner"),
  vDpa: document.getElementById("v-dpa"),
  vCutoff: document.getElementById("v-cutoff"),
  btnCancelVendor: document.getElementById("btn-cancel-vendor"),
  vendorTableBody: document.getElementById("vendor-table-body"),
  vendorEmptyState: document.getElementById("vendor-empty-state"),
  playbookSelect: document.getElementById("playbook-select"),
  playbookSummary: document.getElementById("playbook-summary"),
  playbookProgressBar: document.getElementById("playbook-progress-bar"),
  playbookProgressText: document.getElementById("playbook-progress-text"),
  playbookChecklist: document.getElementById("playbook-checklist"),

  // AI & HITL Governance
  kpiAiHours: document.getElementById("kpi-ai-hours"),
  kpiErrorDrop: document.getElementById("kpi-error-drop"),
  kpiActiveScale: document.getElementById("kpi-active-scale"),
  kpiRetireCount: document.getElementById("kpi-retire-count"),
  hitlForm: document.getElementById("hitl-form"),
  wfName: document.getElementById("wf-name"),
  wfArea: document.getElementById("wf-area"),
  wfRisk: document.getElementById("wf-risk"),
  wfSensitivity: document.getElementById("wf-sensitivity"),
  wfReversibility: document.getElementById("wf-reversibility"),
  wfBaseline: document.getElementById("wf-baseline"),
  wfSaved: document.getElementById("wf-saved"),
  wfErrBefore: document.getElementById("wf-err-before"),
  wfErrAfter: document.getElementById("wf-err-after"),
  hitlTierBadge: document.getElementById("hitl-tier-badge"),
  hitlGuardrailText: document.getElementById("hitl-guardrail-text"),
  hitlDecisionBadge: document.getElementById("hitl-decision-badge"),
  btnAddWorkflow: document.getElementById("btn-add-workflow"),
  hitlBreakdownChart: document.getElementById("hitl-breakdown-chart"),
  aiWorkflowTableBody: document.getElementById("ai-workflow-table-body"),
  btnExportAiCsv: document.getElementById("btn-export-ai-csv"),

  // Escalations & Ops Update
  rootCauseSummary: document.getElementById("root-cause-summary"),
  escCauseFilter: document.getElementById("esc-cause-filter"),
  escStatusFilter: document.getElementById("esc-status-filter"),
  btnToggleAddEsc: document.getElementById("btn-toggle-add-esc"),
  escFormPanel: document.getElementById("esc-form-panel"),
  escForm: document.getElementById("esc-form"),
  escVendor: document.getElementById("esc-vendor"),
  escCountry: document.getElementById("esc-country"),
  escSummary: document.getElementById("esc-summary"),
  escTag: document.getElementById("esc-tag"),
  escCause: document.getElementById("esc-cause"),
  escSeverity: document.getElementById("esc-severity"),
  escRemediation: document.getElementById("esc-remediation"),
  escHours: document.getElementById("esc-hours"),
  btnCancelEsc: document.getElementById("btn-cancel-esc"),
  escalationTableBody: document.getElementById("escalation-table-body"),
  escEmptyState: document.getElementById("esc-empty-state"),
  decisionForm: document.getElementById("decision-form"),
  decisionTitle: document.getElementById("decision-title"),
  decisionRationale: document.getElementById("decision-rationale"),
  btnAddDecision: document.getElementById("btn-add-decision"),
  decisionLogList: document.getElementById("decision-log-list"),
  opsUpdatePreview: document.getElementById("ops-update-preview"),
  btnCopyUpdate: document.getElementById("btn-copy-update"),
  btnDownloadUpdate: document.getElementById("btn-download-update"),
  btnPrintUpdate: document.getElementById("btn-print-update"),

  // Guide
  guideGoVendors: document.getElementById("guide-go-vendors"),
  guideGoAi: document.getElementById("guide-go-ai"),
  guideGoEscalations: document.getElementById("guide-go-escalations")
};

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(msg) {
  els.statusToast.textContent = msg;
  window.clearTimeout(showToast._timer);
  if (msg) {
    showToast._timer = window.setTimeout(() => {
      els.statusToast.textContent = "";
    }, 3600);
  }
}

function switchTab(tabName) {
  if (!els.tabs[tabName] || !els.panels[tabName]) return;
  state.activeTab = tabName;
  for (const key of Object.keys(els.tabs)) {
    const selected = key === tabName;
    els.tabs[key].setAttribute("aria-selected", String(selected));
    els.panels[key].hidden = !selected;
  }
  if (window.location.hash !== `#${tabName}`) {
    window.history.replaceState(null, "", `#${tabName}`);
  }
  if (tabName === "escalations") {
    renderOpsUpdate();
  }
  persistState();
}

function formatDate(isoDate) {
  if (!isoDate) return "Unscheduled";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(d);
}

// Automated Data Quality Audit Rules
const QUALITY_RULES = [
  { key: "dpaSigned", code: "DPA_SIGNED", label: "GDPR / Data Processing Addendum missing", severity: "High" },
  { key: "payrollCutoffUpdated", code: "PAYROLL_CUTOFF_FRESH", label: "Monthly payroll cutoff schedule stale", severity: "High" },
  { key: "slaAddendumValid", code: "SLA_ADDENDUM_VALID", label: "Annual SLA Addendum pending renewal sign-off", severity: "Medium" },
  { key: "escalationContactSet", code: "ESCALATION_CONTACT", label: "Secondary L2 escalation owner unconfigured", severity: "Medium" },
  { key: "playbookCurrent", code: "PLAYBOOK_SYNCED", label: "Country SOP card out of sync with Process Library", severity: "Medium" }
];

function computeAuditFindings() {
  const findings = [];
  let passedChecks = 0;
  const totalChecks = Math.max(1, state.vendors.length * QUALITY_RULES.length);

  for (const vendor of state.vendors) {
    for (const rule of QUALITY_RULES) {
      if (vendor[rule.key]) {
        passedChecks++;
      } else {
        findings.push({
          vendorId: vendor.id,
          vendorCode: vendor.code,
          vendorName: vendor.name,
          region: vendor.region,
          ruleKey: rule.key,
          ruleCode: rule.code,
          label: rule.label,
          severity: rule.severity
        });
      }
    }
  }

  const healthPct = Math.round((passedChecks / totalChecks) * 100);
  const avgSla = state.vendors.length > 0
    ? Math.round(state.vendors.reduce((acc, v) => acc + (Number(v.slaScore) || 0), 0) / state.vendors.length)
    : 100;

  return { findings, healthPct, avgSla, passedChecks, totalChecks };
}

function renderVendorsSection() {
  const audit = computeAuditFindings();
  els.kpiLivePartners.textContent = String(state.vendors.length);
  els.kpiDataHealth.textContent = `${audit.healthPct}%`;
  els.kpiOpenDefects.textContent = String(audit.findings.length);
  els.kpiAvgSla.textContent = `${audit.avgSla}%`;

  if (state.lastAuditRunAt) {
    els.auditSummaryLine.textContent = `Last automated scan at ${state.lastAuditRunAt}: ${audit.passedChecks}/${audit.totalChecks} schema and compliance checks passed.`;
  } else {
    els.auditSummaryLine.textContent = "Validates GDPR/DPA execution, payroll cutoff freshness, SLA addenda, escalation contacts, and country SOP parity.";
  }

  if (audit.findings.length === 0) {
    els.auditFindingsList.innerHTML = `<div class="audit-clean-state">All ${audit.totalChecks} partner compliance and platform data checks passed cleanly with zero open defects.</div>`;
  } else {
    els.auditFindingsList.innerHTML = audit.findings.map((f) => `
      <div class="finding-item ${f.severity === "High" ? "sev-high" : ""}">
        <div>
          <span class="finding-code" translate="no">${escapeHtml(f.vendorCode)} | ${escapeHtml(f.ruleCode)}</span>
          <div class="finding-title">${escapeHtml(f.vendorName)} (${escapeHtml(f.region)})</div>
          <div class="finding-detail">${escapeHtml(f.label)}</div>
        </div>
        <button class="btn btn-secondary btn-sm" type="button" data-action="resolve-finding" data-vendor-id="${escapeHtml(f.vendorId)}" data-rule-key="${escapeHtml(f.ruleKey)}">Resolve finding</button>
      </div>
    `).join("");
  }

  const q = els.vendorSearch.value.trim().toLowerCase();
  const stageFilter = els.vendorStageFilter.value;
  const filtered = state.vendors.filter((v) => {
    const matchQ = !q ||
      v.code.toLowerCase().includes(q) ||
      v.name.toLowerCase().includes(q) ||
      v.region.toLowerCase().includes(q);
    const matchStage = stageFilter === "all" || v.stage === stageFilter;
    return matchQ && matchStage;
  });

  if (filtered.length === 0) {
    els.vendorTableBody.innerHTML = "";
    els.vendorEmptyState.hidden = false;
  } else {
    els.vendorEmptyState.hidden = true;
    els.vendorTableBody.innerHTML = filtered.map((v) => {
      const checksPassed = QUALITY_RULES.filter((r) => Boolean(v[r.key])).length;
      const pct = Math.round((checksPassed / QUALITY_RULES.length) * 100);
      const qClass = pct === 100 ? "pill-good" : pct >= 80 ? "pill-warn" : "pill-danger";
      const stageClass = v.stage === "Live" ? "pill-good" : v.stage === "Migration" || v.stage === "Legal & DPA" ? "pill-warn" : "pill-blue";
      return `
        <tr>
          <td data-label="Code" class="mono-code" translate="no">${escapeHtml(v.code)}</td>
          <td data-label="Partner">
            <span class="primary-cell">${escapeHtml(v.name)}</span>
            <span class="secondary-cell">${escapeHtml(v.region)} | ${escapeHtml(v.type)}</span>
          </td>
          <td data-label="Stage"><span class="status-pill ${stageClass}">${escapeHtml(v.stage)}</span></td>
          <td data-label="Data Quality"><span class="status-pill ${qClass}">${checksPassed}/5 (${pct}%)</span></td>
          <td data-label="SLA" class="num-mono">${v.slaScore}%</td>
          <td data-label="Renewal" class="num-mono">${escapeHtml(formatDate(v.renewalDate))}</td>
          <td data-label="Owner">${escapeHtml(v.owner)}</td>
        </tr>
      `;
    }).join("");
  }

  renderPlaybook();
}

function renderPlaybook() {
  const key = state.selectedPlaybook;
  els.playbookSelect.value = key;
  const pb = state.playbooks[key] || state.playbooks.onboarding;
  els.playbookSummary.textContent = pb.summary;
  const total = pb.steps.length;
  const doneCount = pb.steps.filter((s) => s.done).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  els.playbookProgressBar.style.width = `${pct}%`;
  els.playbookProgressText.textContent = `${doneCount} / ${total} complete (${pct}%)`;

  els.playbookChecklist.innerHTML = pb.steps.map((step) => `
    <label class="check-row ${step.done ? "is-done" : ""}">
      <input type="checkbox" data-pb-key="${escapeHtml(key)}" data-step-id="${escapeHtml(step.id)}" ${step.done ? "checked" : ""} />
      <span>
        <span class="check-label">${escapeHtml(step.label)}</span>
        <span class="check-owner">Owner: ${escapeHtml(step.owner)}</span>
      </span>
    </label>
  `).join("");
}

// HITL Oversight Classifier Logic
function classifyHitlWorkflow(risk, sensitivity, reversibility, hoursSaved, errBefore, errAfter) {
  let tier = "Tier 1: Autonomous AI";
  let tierKey = "tier1";
  let pillClass = "pill-good";
  let guardrail = "Safe to execute automatically on schedule or trigger with read-only audit logging.";

  if (risk === "High" || reversibility === "Hard" || (sensitivity === "Live Platform Write" && risk !== "Low")) {
    tier = "Tier 3: Human-Led + AI Assist";
    tierKey = "tier3";
    pillClass = "pill-danger";
    guardrail = "Strict AI safety guardrail: AI summarizes diffs or drafts options only; Legal/VRM signs off every action.";
  } else if (risk === "Medium" || sensitivity === "Draft Only" || sensitivity === "Live Platform Write" || reversibility === "Moderate") {
    tier = "Tier 2: AI Draft + Human Approve";
    tierKey = "tier2";
    pillClass = "pill-warn";
    guardrail = "AI drafts messages, tags, or SOP updates; Operations owner verifies accuracy before commit or partner send.";
  }

  let suggestedDecision = "Scale";
  if (errAfter > errBefore || hoursSaved <= 2) {
    suggestedDecision = "Retire";
  } else if (errAfter > errBefore * 0.6 || hoursSaved < 6) {
    suggestedDecision = "Iterate";
  }

  return { tier, tierKey, pillClass, guardrail, suggestedDecision };
}

function updateHitlClassifierPreview() {
  const res = classifyHitlWorkflow(
    els.wfRisk.value,
    els.wfSensitivity.value,
    els.wfReversibility.value,
    parseFloat(els.wfSaved.value) || 0,
    parseFloat(els.wfErrBefore.value) || 0,
    parseFloat(els.wfErrAfter.value) || 0
  );
  els.hitlTierBadge.textContent = res.tier;
  els.hitlTierBadge.className = `status-pill ${res.pillClass}`;
  els.hitlGuardrailText.textContent = res.guardrail;

  const decClass = res.suggestedDecision === "Scale"
    ? "pill-good"
    : res.suggestedDecision === "Iterate"
      ? "pill-warn"
      : "pill-danger";
  els.hitlDecisionBadge.textContent = `Recommended: ${res.suggestedDecision}`;
  els.hitlDecisionBadge.className = `status-pill ${decClass}`;
}

function renderAiSection() {
  updateHitlClassifierPreview();

  const enriched = state.aiWorkflows.map((wf) => ({
    wf,
    hitl: classifyHitlWorkflow(wf.complianceRisk, wf.dataSensitivity, wf.reversibility, wf.hoursSavedMo, wf.errorBeforePct, wf.errorAfterPct)
  }));

  const activeScale = enriched.filter((x) => x.wf.decision === "Scale");
  const reviewOrRetire = enriched.filter((x) => x.wf.decision !== "Scale");
  const totalSaved = enriched
    .filter((x) => x.wf.decision !== "Retire")
    .reduce((acc, x) => acc + (Number(x.wf.hoursSavedMo) || 0), 0);
  const avgErrDelta = activeScale.length > 0
    ? Math.round(activeScale.reduce((acc, x) => acc + (x.wf.errorAfterPct - x.wf.errorBeforePct), 0) / activeScale.length)
    : 0;

  els.kpiAiHours.textContent = `${totalSaved.toFixed(1)} hrs`;
  els.kpiErrorDrop.textContent = `${avgErrDelta > 0 ? "+" : ""}${avgErrDelta}%`;
  els.kpiActiveScale.textContent = String(activeScale.length);
  els.kpiRetireCount.textContent = String(reviewOrRetire.length);

  // Breakdown bars by HITL tier
  const tiers = [
    { key: "tier1", label: "Tier 1: Autonomous AI", fillClass: "fill-good", note: "Low-risk routing tags & read-only SLA digests" },
    { key: "tier2", label: "Tier 2: AI Draft + Human Approve", fillClass: "fill-warn", note: "Partner comms, onboarding SOP drafts & cutoff updates" },
    { key: "tier3", label: "Tier 3: Human-Led + AI Assist", fillClass: "fill-danger", note: "GDPR DPAs, statutory compliance & legal clause reviews" }
  ];
  const sumAll = Math.max(
    enriched.reduce((acc, x) => acc + (Number(x.wf.hoursSavedMo) || 0), 0),
    1
  );

  els.hitlBreakdownChart.innerHTML = tiers.map((t) => {
    const items = enriched.filter((x) => x.hitl.tierKey === t.key);
    const hrs = items.reduce((acc, x) => acc + (Number(x.wf.hoursSavedMo) || 0), 0);
    const widthPct = Math.round((hrs / sumAll) * 100);
    return `
      <div class="tier-bar-block">
        <div class="tier-bar-head">
          <strong>${escapeHtml(t.label)} (${items.length})</strong>
          <span class="num-mono">${hrs.toFixed(1)} hrs/mo</span>
        </div>
        <div class="tier-bar-track" aria-hidden="true">
          <div class="tier-bar-fill ${t.fillClass}" style="width: ${widthPct}%"></div>
        </div>
        <div class="tier-bar-note">${escapeHtml(t.note)}</div>
      </div>
    `;
  }).join("");

  els.aiWorkflowTableBody.innerHTML = enriched.map(({ wf, hitl }) => {
    const decClass = wf.decision === "Scale" ? "pill-good" : wf.decision === "Iterate" ? "pill-warn" : "pill-danger";
    const errDelta = wf.errorAfterPct - wf.errorBeforePct;
    const errDeltaClass = errDelta <= 0 ? "text-good" : "text-danger";
    return `
      <tr>
        <td data-label="Workflow">
          <span class="primary-cell">${escapeHtml(wf.name)}</span>
          <span class="secondary-cell">${escapeHtml(wf.area)} | ${escapeHtml(wf.guardrail)}</span>
        </td>
        <td data-label="HITL Tier"><span class="status-pill ${hitl.pillClass}">${escapeHtml(hitl.tier)}</span></td>
        <td data-label="Saved / Mo" class="num-mono">${Number(wf.hoursSavedMo).toFixed(1)} hrs</td>
        <td data-label="Error Change" class="num-mono ${errDeltaClass}">${wf.errorBeforePct}% to ${wf.errorAfterPct}%</td>
        <td data-label="Decision">
          <button class="status-pill ${decClass} pill-clickable" type="button" data-action="cycle-ai-decision" data-id="${escapeHtml(wf.id)}" title="Click to cycle Scale, Iterate, Retire">
            ${escapeHtml(wf.decision)}
          </button>
        </td>
        <td data-label="Actions">
          <button class="btn btn-sm btn-ghost btn-danger-ghost" type="button" data-action="delete-ai" data-id="${escapeHtml(wf.id)}" aria-label="Remove ${escapeHtml(wf.name)}">Remove</button>
        </td>
      </tr>
    `;
  }).join("");
}

function renderEscalationsSection() {
  const causes = ["Missing Cutoff SOP", "Vendor Data Mismatch", "Partner SLA Miss", "Zendesk Routing Gap"];
  els.rootCauseSummary.innerHTML = causes.map((cause) => {
    const matching = state.escalations.filter((e) => e.rootCause === cause);
    const openCount = matching.filter((e) => e.status === "Open").length;
    const hrs = matching.reduce((acc, e) => acc + (Number(e.hoursLost) || 0), 0);
    const fixHint = matching[0]?.remediationType || "SOP Update";
    return `
      <div class="cluster-item">
        <div class="cluster-title">${escapeHtml(cause)}</div>
        <div class="cluster-metrics">${matching.length} total (${openCount} open) | ${hrs.toFixed(1)}h lost</div>
        <div class="cluster-fix">Primary lever: ${escapeHtml(fixHint)}</div>
      </div>
    `;
  }).join("");

  const causeFilter = els.escCauseFilter.value;
  const statusFilter = els.escStatusFilter.value;
  const filtered = state.escalations.filter((e) => {
    const matchCause = causeFilter === "all" || e.rootCause === causeFilter;
    const matchStatus = statusFilter === "all" || e.status === statusFilter;
    return matchCause && matchStatus;
  });

  if (filtered.length === 0) {
    els.escalationTableBody.innerHTML = "";
    els.escEmptyState.hidden = false;
  } else {
    els.escEmptyState.hidden = true;
    els.escalationTableBody.innerHTML = filtered.map((e) => {
      const sClass = e.status === "Fixed" ? "pill-good" : e.severity === "High" ? "pill-danger" : "pill-warn";
      const btnText = e.status === "Open" ? "Apply root-cause fix" : "Reopen";
      return `
        <tr>
          <td data-label="Ticket">
            <span class="mono-code" translate="no">${escapeHtml(e.id)}</span>
            <span class="secondary-cell" translate="no">${escapeHtml(e.zendeskTag)}</span>
          </td>
          <td data-label="Issue">
            <span class="primary-cell">${escapeHtml(e.vendorName)} (${escapeHtml(e.country)})</span>
            <span class="secondary-cell">${escapeHtml(e.summary)}</span>
          </td>
          <td data-label="Root Cause"><span class="status-pill pill-neutral">${escapeHtml(e.rootCause)}</span></td>
          <td data-label="Fix Path"><span class="status-pill pill-blue">${escapeHtml(e.remediationType)}</span></td>
          <td data-label="Rework" class="num-mono">${Number(e.hoursLost).toFixed(1)} hrs</td>
          <td data-label="Status">
            <div class="toolbar-actions">
              <span class="status-pill ${sClass}">${escapeHtml(e.status)}</span>
              <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-esc" data-id="${escapeHtml(e.id)}">${btnText}</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  els.decisionLogList.innerHTML = state.decisions.map((d) => `
    <div class="decision-item">
      <span class="decision-date">${escapeHtml(formatDate(d.date))}</span>
      <div class="decision-title">${escapeHtml(d.title)}</div>
      <p class="decision-rationale">${escapeHtml(d.rationale)}</p>
    </div>
  `).join("");

  renderOpsUpdate();
}

function buildOpsUpdateMarkdown() {
  const audit = computeAuditFindings();
  const activeAi = state.aiWorkflows.filter((w) => w.decision !== "Retire");
  const totalAiHours = activeAi.reduce((acc, w) => acc + (Number(w.hoursSavedMo) || 0), 0);
  const openEsc = state.escalations.filter((e) => e.status === "Open");
  const fixedEsc = state.escalations.filter((e) => e.status === "Fixed");
  const todayLabel = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date());

  const lines = [
    `VENDOR OPERATIONS & AI GOVERNANCE UPDATE`,
    `Date: ${todayLabel} | Network: ${state.vendors.length} EOR & Benefits Partners`,
    ``,
    `1. PARTNER DATA QUALITY & COMPLIANCE HEALTH`,
    `- Fleet Data Quality Score: ${audit.healthPct}% (${audit.passedChecks}/${audit.totalChecks} checks passing)`,
    `- Open Platform/Compliance Defects: ${audit.findings.length}`,
    `- Rolling Average Partner SLA: ${audit.avgSla}%`,
    ``,
    `2. AI-FIRST WORKFLOWS & HUMAN OVERSIGHT`,
    `- Active AI Automations: ${activeAi.length} workflow(s) saving ${totalAiHours.toFixed(1)} hours/month`,
    `- Flagged for Iteration / Retirement: ${state.aiWorkflows.filter((w) => w.decision !== "Scale").length}`
  ];

  for (const w of state.aiWorkflows.slice(0, 4)) {
    const h = classifyHitlWorkflow(w.complianceRisk, w.dataSensitivity, w.reversibility, w.hoursSavedMo, w.errorBeforePct, w.errorAfterPct);
    lines.push(`  * ${w.name} [${h.tier} | ${w.decision}]: ${w.hoursSavedMo}h/mo saved, errors ${w.errorBeforePct}% -> ${w.errorAfterPct}%`);
  }

  lines.push(
    ``,
    `3. ZENDESK ESCALATION ROOT-CAUSE TRACKING`,
    `- Fixed at Root: ${fixedEsc.length} | Open Action Items: ${openEsc.length}`
  );
  for (const e of openEsc.slice(0, 4)) {
    lines.push(`  * [${e.id}] ${e.vendorName} (${e.rootCause}): ${e.remediationType} planned`);
  }

  lines.push(``, `4. RECENT PROCESS & GOVERNANCE DECISIONS`);
  for (const d of state.decisions.slice(0, 3)) {
    lines.push(`- (${d.date}) ${d.title}`);
  }

  return lines.join("\n");
}

function renderOpsUpdate() {
  els.opsUpdatePreview.textContent = buildOpsUpdateMarkdown();
}

function renderAll() {
  renderVendorsSection();
  renderAiSection();
  renderEscalationsSection();
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvCell(v) {
  return `"${String(v ?? "").replaceAll('"', '""')}"`;
}

function prependDecision(title, rationale) {
  state.decisions.unshift({
    id: `dec-${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    title,
    rationale
  });
}

function bindEvents() {
  for (const [key, btn] of Object.entries(els.tabs)) {
    btn.addEventListener("click", () => switchTab(key));
  }

  els.btnOpenGuide.addEventListener("click", () => switchTab("guide"));
  els.guideGoVendors.addEventListener("click", () => switchTab("vendors"));
  els.guideGoAi.addEventListener("click", () => switchTab("ai"));
  els.guideGoEscalations.addEventListener("click", () => switchTab("escalations"));

  // Panel 1 events
  els.btnRunAudit.addEventListener("click", () => {
    state.lastAuditRunAt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit"
    }).format(new Date());
    persistState();
    renderAll();
    const { findings, healthPct } = computeAuditFindings();
    showToast(`Audit complete: ${healthPct}% health (${findings.length} open findings)`);
  });

  els.auditFindingsList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='resolve-finding']");
    if (!btn) return;
    const vendor = state.vendors.find((v) => v.id === btn.dataset.vendorId);
    const ruleKey = btn.dataset.ruleKey;
    if (!vendor || !(ruleKey in vendor)) return;

    vendor[ruleKey] = true;
    vendor.slaScore = Math.min(100, vendor.slaScore + 2);
    prependDecision(
      `Resolved ${ruleKey} gap for ${vendor.code} (${vendor.name})`,
      `Verified and synced compliance data check in Vendor Ops Control Tower.`
    );
    persistState();
    renderAll();
    showToast(`Resolved defect on ${vendor.code}; data health updated`);
  });

  els.vendorSearch.addEventListener("input", renderVendorsSection);
  els.vendorStageFilter.addEventListener("change", renderVendorsSection);

  els.btnToggleAddVendor.addEventListener("click", () => {
    els.vendorFormPanel.hidden = !els.vendorFormPanel.hidden;
    if (!els.vendorFormPanel.hidden) els.vCode.focus();
  });

  els.btnCancelVendor.addEventListener("click", () => {
    els.vendorFormPanel.hidden = true;
    els.vendorForm.reset();
  });

  els.vendorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = els.vCode.value.trim();
    const name = els.vName.value.trim();
    if (!code || !name) {
      showToast("Enter both a partner code and legal name.");
      return;
    }
    state.vendors.unshift({
      id: `v-${Date.now()}`,
      code,
      name,
      region: els.vRegion.value.trim() || "EMEA",
      type: els.vType.value,
      stage: els.vStage.value,
      slaScore: Math.min(100, Math.max(50, parseInt(els.vSla.value, 10) || 95)),
      dpaSigned: els.vDpa.checked,
      payrollCutoffUpdated: els.vCutoff.checked,
      slaAddendumValid: true,
      escalationContactSet: true,
      playbookCurrent: false,
      renewalDate: els.vRenewal.value || "2027-06-01",
      owner: els.vOwner.value.trim() || "Ifeoluwa A."
    });
    els.vendorFormPanel.hidden = true;
    els.vendorForm.reset();
    persistState();
    renderAll();
    showToast(`Onboarded ${code} (${name})`);
  });

  els.btnExportVendorsCsv.addEventListener("click", () => {
    const header = ["Code", "Name", "Region", "Type", "Stage", "SLA %", "DPA Signed", "Cutoff Fresh", "Addendum Valid", "Escalation Set", "Playbook Synced", "Renewal Date", "Owner"];
    const rows = state.vendors.map((v) => [
      csvCell(v.code), csvCell(v.name), csvCell(v.region), csvCell(v.type), csvCell(v.stage),
      v.slaScore, v.dpaSigned, v.payrollCutoffUpdated, v.slaAddendumValid, v.escalationContactSet,
      v.playbookCurrent, csvCell(v.renewalDate), csvCell(v.owner)
    ].join(","));
    downloadFile("vendor-partner-roster.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported vendor-partner-roster.csv");
  });

  els.btnResetAll.addEventListener("click", () => {
    const currentTab = state.activeTab;
    state = cloneDefaults();
    state.activeTab = currentTab;
    persistState();
    renderAll();
    showToast("Restored sample EMEA vendor, AI, and Zendesk datasets");
  });

  els.playbookSelect.addEventListener("change", () => {
    state.selectedPlaybook = els.playbookSelect.value;
    persistState();
    renderPlaybook();
  });

  els.playbookChecklist.addEventListener("change", (e) => {
    const box = e.target.closest("input[type='checkbox']");
    if (!box) return;
    const pb = state.playbooks[box.dataset.pbKey];
    const step = pb?.steps.find((s) => s.id === box.dataset.stepId);
    if (!step) return;
    step.done = box.checked;
    persistState();
    renderPlaybook();
    showToast(`Updated playbook step: ${step.done ? "completed" : "reopened"}`);
  });

  // Panel 2 AI & HITL events
  [els.wfRisk, els.wfSensitivity, els.wfReversibility, els.wfSaved, els.wfErrBefore, els.wfErrAfter].forEach((input) => {
    input.addEventListener("input", updateHitlClassifierPreview);
    input.addEventListener("change", updateHitlClassifierPreview);
  });

  els.hitlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = els.wfName.value.trim();
    if (!name) {
      showToast("Enter a workflow name before adding.");
      els.wfName.focus();
      return;
    }
    const saved = Math.max(0, parseFloat(els.wfSaved.value) || 0);
    const errBefore = Math.max(0, parseFloat(els.wfErrBefore.value) || 0);
    const errAfter = Math.max(0, parseFloat(els.wfErrAfter.value) || 0);
    const hitl = classifyHitlWorkflow(els.wfRisk.value, els.wfSensitivity.value, els.wfReversibility.value, saved, errBefore, errAfter);

    state.aiWorkflows.unshift({
      id: `ai-${Date.now()}`,
      name,
      area: els.wfArea.value.trim() || "Vendor Ops",
      complianceRisk: els.wfRisk.value,
      dataSensitivity: els.wfSensitivity.value,
      reversibility: els.wfReversibility.value,
      baselineHoursMo: Math.max(1, parseFloat(els.wfBaseline.value) || 1),
      hoursSavedMo: saved,
      errorBeforePct: errBefore,
      errorAfterPct: errAfter,
      decision: hitl.suggestedDecision,
      guardrail: hitl.guardrail
    });
    els.wfName.value = "";
    persistState();
    renderAll();
    showToast(`Added "${name}" under ${hitl.tier}`);
  });

  els.aiWorkflowTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const idx = state.aiWorkflows.findIndex((w) => w.id === btn.dataset.id);
    if (idx === -1) return;
    const wf = state.aiWorkflows[idx];

    if (btn.dataset.action === "cycle-ai-decision") {
      const flow = ["Scale", "Iterate", "Retire"];
      wf.decision = flow[(flow.indexOf(wf.decision) + 1) % flow.length];
      persistState();
      renderAll();
      showToast(`"${wf.name}" governance status set to ${wf.decision}`);
    } else if (btn.dataset.action === "delete-ai") {
      state.aiWorkflows.splice(idx, 1);
      persistState();
      renderAll();
      showToast(`Removed "${wf.name}" from AI ledger`);
    }
  });

  els.btnExportAiCsv.addEventListener("click", () => {
    const header = ["Workflow", "Area", "HITL Tier", "Saved Hours/Mo", "Error Before %", "Error After %", "Governance Decision", "Guardrail"];
    const rows = state.aiWorkflows.map((w) => {
      const hitl = classifyHitlWorkflow(w.complianceRisk, w.dataSensitivity, w.reversibility, w.hoursSavedMo, w.errorBeforePct, w.errorAfterPct);
      return [
        csvCell(w.name), csvCell(w.area), csvCell(hitl.tier), w.hoursSavedMo,
        w.errorBeforePct, w.errorAfterPct, csvCell(w.decision), csvCell(w.guardrail)
      ].join(",");
    });
    downloadFile("ai-hitl-governance-ledger.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported ai-hitl-governance-ledger.csv");
  });

  // Panel 3 Escalations & Ops Update
  els.escCauseFilter.addEventListener("change", renderEscalationsSection);
  els.escStatusFilter.addEventListener("change", renderEscalationsSection);

  els.btnToggleAddEsc.addEventListener("click", () => {
    els.escFormPanel.hidden = !els.escFormPanel.hidden;
    if (!els.escFormPanel.hidden) els.escVendor.focus();
  });

  els.btnCancelEsc.addEventListener("click", () => {
    els.escFormPanel.hidden = true;
    els.escForm.reset();
  });

  els.escForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const vendorName = els.escVendor.value.trim();
    const summary = els.escSummary.value.trim();
    if (!vendorName || !summary) {
      showToast("Enter both a partner name and ticket summary.");
      return;
    }
    const maxNum = state.escalations.reduce((m, item) => Math.max(m, parseInt(item.id.replace(/\D+/g, ""), 10) || 8140), 8149);
    const id = `ZD-${maxNum + 1}`;
    state.escalations.unshift({
      id,
      vendorName,
      country: els.escCountry.value.trim() || "EMEA",
      summary,
      zendeskTag: els.escTag.value.trim() || "vendor_ops_escalation",
      rootCause: els.escCause.value,
      severity: els.escSeverity.value,
      remediationType: els.escRemediation.value,
      status: "Open",
      hoursLost: Math.max(0.5, parseFloat(els.escHours.value) || 2)
    });
    els.escFormPanel.hidden = true;
    els.escForm.reset();
    persistState();
    renderAll();
    showToast(`Logged Zendesk case ${id}`);
  });

  els.escalationTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='toggle-esc']");
    if (!btn) return;
    const item = state.escalations.find((x) => x.id === btn.dataset.id);
    if (!item) return;
    item.status = item.status === "Open" ? "Fixed" : "Open";
    if (item.status === "Fixed") {
      prependDecision(
        `Applied ${item.remediationType} for ${item.id} (${item.rootCause})`,
        `Eliminated recurring issue on ${item.vendorName} (${item.country}): ${item.summary}`
      );
    }
    persistState();
    renderAll();
    showToast(`${item.id} marked ${item.status}`);
  });

  els.decisionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = els.decisionTitle.value.trim();
    const rationale = els.decisionRationale.value.trim();
    if (!title || !rationale) {
      showToast("Enter both a decision title and operational rationale.");
      return;
    }
    prependDecision(title, rationale);
    els.decisionForm.reset();
    persistState();
    renderAll();
    showToast("Added entry to Process Decision Log");
  });

  els.btnCopyUpdate.addEventListener("click", async () => {
    const text = buildOpsUpdateMarkdown();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied executive ops update to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Copied executive ops update to clipboard");
    }
  });

  els.btnDownloadUpdate.addEventListener("click", () => {
    downloadFile("vendor-ops-executive-update.md", buildOpsUpdateMarkdown(), "text/markdown;charset=utf-8");
    showToast("Downloaded vendor-ops-executive-update.md");
  });

  els.btnPrintUpdate.addEventListener("click", () => {
    window.print();
  });

  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace(/^#/, "");
    if (h && els.tabs[h]) switchTab(h);
  });
}

// Boot
bindEvents();
renderAll();

const initialTab = window.location.hash.replace(/^#/, "");
if (initialTab && els.tabs[initialTab]) {
  switchTab(initialTab);
} else {
  switchTab(state.activeTab || "vendors");
}
