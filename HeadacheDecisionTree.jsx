import React from "react";

function Tooltip({ content, children }) {
  return (
    <span title={content} style={{ textDecoration: "underline dotted", cursor: "help" }}>
      {children}
    </span>
  );
}

export default function HeadacheDecisionTree() {
  return (
    <div style={{ padding: "1rem", fontFamily: "Arial", lineHeight: 1.6 }}>
      <h1>🧠 Headache Clinical Decision Tree</h1>

      <p>
        <Tooltip content="Look for pulsatile, unilateral pain with nausea or aura">
          <strong>Migraine?</strong>
        </Tooltip>{" "}
        ➝{" "}
        <Tooltip content="Use NSAIDs or Triptans for mild to moderate attacks">
          <span style={{ color: "blue" }}>Abortive: NSAID, Triptan</span>
        </Tooltip>
        ,{" "}
        <Tooltip content="≥4 attacks/month or disability? Add a preventive agent">
          <span style={{ color: "green" }}>
            Preventive: Beta-blocker, TCA, CGRP mAb
          </span>
        </Tooltip>
      </p>

      <p>
        <Tooltip content="Excruciating orbital pain + autonomic symptoms (tearing, pacing)">
          <strong>Cluster Headache?</strong>
        </Tooltip>{" "}
        ➝{" "}
        <Tooltip content="Oxygen via non-rebreather or SubQ sumatriptan">
          <span style={{ color: "blue" }}>
            Abortive: High-flow O₂ or SubQ Triptan
          </span>
        </Tooltip>
        ,{" "}
        <Tooltip content="First-line preventive is Verapamil">
          <span style={{ color: "green" }}>
            Preventive: Verapamil, Galcanezumab
          </span>
        </Tooltip>
      </p>

      <p>
        <Tooltip content="Mild, bilateral 'hatband' pain with no aura">
          <strong>Tension-Type?</strong>
        </Tooltip> ➝{" "}
        <Tooltip content="Use OTC analgesics, NSAIDs, limit use to avoid MOH">
          <span style={{ color: "blue" }}>Abortive: NSAID or Combo Analgesic</span>
        </Tooltip>
        ,{" "}
        <Tooltip content="Amitriptyline is first-line preventive if frequent">
          <span style={{ color: "green" }}>Preventive: Amitriptyline</span>
        </Tooltip>
      </p>

      <p>
        <Tooltip content="Daily headache + frequent triptan/NSAID use">
          <strong>Medication Overuse Headache?</strong>
        </Tooltip>{" "}
        ➝{" "}
        <Tooltip content="Taper acute meds slowly and add a preventive agent">
          <span style={{ color: "orange" }}>Plan: Taper + Add Prevention</span>
        </Tooltip>
      </p>
    </div>
  );
}
