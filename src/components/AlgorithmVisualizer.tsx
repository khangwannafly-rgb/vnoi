"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { MathText } from "@/components/MathText";
import type { LessonDocument } from "@/types/curriculum";

export function AlgorithmVisualizer({
  simulation,
}: {
  simulation: LessonDocument["simulation"];
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [simulation]);

  const steps = simulation.steps;
  const current = steps[stepIdx] ?? steps[0];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 1500);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  if (!current) return null;

  return (
    <div className="surface stack-md">
      <div className="row-between">
        <div>
          <div style={{ fontWeight: 700, fontSize: 15.5 }}>{simulation.title}</div>
          <div className="mono" style={{ fontSize: 12.5, color: "var(--text-muted)", marginTop: 2 }}>
            Input minh họa: {simulation.sampleInput}
          </div>
        </div>
        <div className="row" style={{ gap: 6 }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Về bước đầu"
            title="Về bước đầu"
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            className="btn btn-sm"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(0, s - 1));
            }}
          >
            <SkipBack size={14} /> Trước
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => {
              if (stepIdx >= steps.length - 1) {
                setStepIdx(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? "Tạm dừng" : "Chạy tự động"}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
          >
            Tiếp <SkipForward size={14} />
          </button>
        </div>
      </div>

      {/* Step selector strip */}
      <div className="row" style={{ gap: 6 }}>
        {steps.map((s, idx) => (
          <button
            key={s.stepIndex}
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(idx);
            }}
            className={`btn btn-sm ${idx === stepIdx ? "btn-primary" : ""}`}
            style={{ minWidth: 36 }}
          >
            B{idx + 1}
          </button>
        ))}
        <span style={{ fontSize: 12.5, color: "var(--text-muted)", marginLeft: 6 }}>
          Bước {stepIdx + 1} / {steps.length}
        </span>
      </div>

      {/* Current Step Description */}
      <div className="callout">
        <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 4 }}>
          <MathText inline text={current.title} />
        </div>
        <div style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
          <MathText inline text={current.explanation} />
        </div>
      </div>

      {/* Array Visualization */}
      {current.arrayState && current.arrayState.length > 0 && (
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
            Trạng thái mảng dữ liệu
          </div>
          <div className="viz-array">
            {current.arrayState.map((cell, cIdx) => (
              <div
                key={`${cell.index}-${cIdx}`}
                className={`viz-cell ${cell.highlight ?? "default"}`}
              >
                <div className="viz-cell-idx mono">[{cell.index}]</div>
                <div className="viz-cell-val mono">{cell.value}</div>
                {cell.label && <div className="viz-cell-lbl mono">{cell.label}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Secondary Array (e.g., Prefix Sum P[]) */}
      {current.secondaryArray && (
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
            {current.secondaryArray.name}
          </div>
          <div className="viz-array">
            {current.secondaryArray.cells.map((cell) => (
              <div
                key={`sec-${cell.index}`}
                className={`viz-cell ${cell.highlight ?? "default"}`}
              >
                <div className="viz-cell-idx mono">[{cell.index}]</div>
                <div className="viz-cell-val mono">{cell.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive SVG Graph Visualization */}
      {current.graphState && (
        <div
          style={{
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-sm)",
            background: "var(--bg-subtle)",
            padding: 12,
            overflowX: "auto",
          }}
        >
          <svg viewBox="0 0 500 230" style={{ width: "100%", maxWidth: 560, height: "auto", display: "block", margin: "0 auto" }}>
            {current.graphState.edges.map((edge, idx) => {
              const fromNode = current.graphState?.nodes.find((n) => n.id === edge.from);
              const toNode = current.graphState?.nodes.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;
              const stroke = edge.active
                ? "var(--accent)"
                : edge.relaxed
                  ? "var(--success)"
                  : "var(--border-strong)";
              const isVertical = Math.abs(fromNode.x - toNode.x) < 18;
              const mx = (fromNode.x + toNode.x) / 2 + (isVertical ? 14 : 0);
              const my = (fromNode.y + toNode.y) / 2 + (isVertical ? 4 : -9);
              return (
                <g key={idx}>
                  <line
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={stroke}
                    strokeWidth={edge.active || edge.relaxed ? 3 : 1.75}
                  />
                  {edge.weight !== undefined && (
                    <text
                      x={mx}
                      y={my}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--text-primary)"
                    >
                      {edge.weight}
                    </text>
                  )}
                </g>
              );
            })}
            {current.graphState.nodes.map((node) => {
              const fill =
                node.state === "current"
                  ? "var(--accent)"
                  : node.state === "queued"
                    ? "var(--warning-soft)"
                    : node.state === "visited"
                      ? "var(--success-soft)"
                      : "var(--bg-surface)";
              const stroke =
                node.state === "current"
                  ? "var(--accent)"
                  : node.state === "queued"
                    ? "var(--warning)"
                    : node.state === "visited"
                      ? "var(--success)"
                      : "var(--border-strong)";
              const textColor =
                node.state === "current" ? "#ffffff" : "var(--text-primary)";
              const distY = node.y < 80 ? node.y - 28 : node.y + 37;
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={21}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={2.5}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill={textColor}
                  >
                    {node.id}
                  </text>
                  {node.dist !== undefined && (
                    <text
                      x={node.x}
                      y={distY}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="var(--text-secondary)"
                    >
                      d={node.dist}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* 2D DP Table Visualization */}
      {current.dpTable && (
        <div className="table-wrap">
          <table className="data-table mono">
            <thead>
              <tr>
                <th>Trạng thái</th>
                {current.dpTable.colLabels.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {current.dpTable.cells.map((row, rIdx) => (
                <tr key={rIdx}>
                  <td style={{ fontWeight: 700 }}>{current.dpTable?.rowLabels[rIdx]}</td>
                  {row.map((val, cIdx) => {
                    const isActive =
                      current.dpTable?.activeCell?.[0] === rIdx &&
                      current.dpTable?.activeCell?.[1] === cIdx;
                    const isDep = current.dpTable?.dependencyCells?.some(
                      ([dr, dc]) => dr === rIdx && dc === cIdx
                    );
                    return (
                      <td
                        key={cIdx}
                        style={{
                          fontWeight: isActive ? 700 : 500,
                          background: isActive
                            ? "var(--accent-soft)"
                            : isDep
                              ? "var(--warning-soft)"
                              : undefined,
                          color: isActive ? "var(--accent-text)" : undefined,
                        }}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Variable State Table */}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Biến / Đại lượng theo dõi</th>
              <th>Giá trị tại Bước {stepIdx + 1}</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(current.variables).map(([k, v]) => (
              <tr key={k}>
                <td className="mono" style={{ fontWeight: 600 }}>{k}</td>
                <td className="mono"><MathText inline text={String(v)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
