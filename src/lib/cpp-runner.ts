import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

export interface CompilerStatus {
  available: boolean;
  version: string | null;
  standard: string;
}

export interface TestCaseRunResult {
  index: number;
  input: string;
  expectedOutput?: string;
  actualOutput: string;
  stderr: string;
  exitCode: number | null;
  timeMs: number;
  verdict: "PASSED" | "WRONG_ANSWER" | "TIME_LIMIT" | "RUNTIME_ERROR" | "EXECUTED";
}

export interface CompileAndRunResponse {
  compilerAvailable: boolean;
  compiled: boolean;
  compileStderr: string;
  compileTimeMs: number;
  results: TestCaseRunResult[];
}

function runExecFile(
  cmd: string,
  args: string[],
  options: { input?: string; timeoutMs: number; maxBuffer?: number }
): Promise<{
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  timeMs: number;
}> {
  return new Promise((resolve) => {
    const start = performance.now();
    const child = execFile(
      cmd,
      args,
      {
        timeout: options.timeoutMs,
        maxBuffer: options.maxBuffer ?? 2 * 1024 * 1024,
        killSignal: "SIGKILL",
      },
      (error, stdout, stderr) => {
        const timeMs = Math.round(performance.now() - start);
        const err = error as (NodeJS.ErrnoException & { killed?: boolean; code?: number | string }) | null;
        const timedOut = Boolean(err?.killed);
        const exitCode =
          err === null
            ? 0
            : typeof err.code === "number"
              ? err.code
              : 1;
        resolve({
          stdout: String(stdout ?? ""),
          stderr: String(stderr ?? ""),
          exitCode,
          timedOut,
          timeMs,
        });
      }
    );
    if (options.input !== undefined && child.stdin) {
      child.stdin.write(options.input);
      child.stdin.end();
    }
  });
}

export async function getCpp17CompilerStatus(): Promise<CompilerStatus> {
  const res = await runExecFile("g++", ["--version"], { timeoutMs: 2500 });
  if (res.exitCode === 0 && res.stdout.trim()) {
    return {
      available: true,
      version: res.stdout.split("\n")[0].trim(),
      standard: "C++17 (-std=c++17 -O2 -Wall -Wextra)",
    };
  }
  return {
    available: false,
    version: null,
    standard: "C++17",
  };
}

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

export async function compileAndRunCpp17(params: {
  code: string;
  testCases: Array<{ input: string; expectedOutput?: string }>;
  timeLimitMs?: number;
}): Promise<CompileAndRunResponse> {
  const status = await getCpp17CompilerStatus();
  if (!status.available) {
    return {
      compilerAvailable: false,
      compiled: false,
      compileStderr: "Không tìm thấy trình biên dịch g++ trên máy chủ.",
      compileTimeMs: 0,
      results: [],
    };
  }

  const runId = crypto.randomBytes(8).toString("hex");
  const workDir = path.join(os.tmpdir(), `hsg-cpp17-${runId}`);
  fs.mkdirSync(workDir, { recursive: true });
  const srcPath = path.join(workDir, "main.cpp");
  const binPath = path.join(workDir, "main");

  try {
    fs.writeFileSync(srcPath, params.code, "utf8");
    const compileRes = await runExecFile(
      "g++",
      ["-std=c++17", "-O2", "-Wall", "-Wextra", srcPath, "-o", binPath],
      { timeoutMs: 8000 }
    );

    if (compileRes.exitCode !== 0 || !fs.existsSync(binPath)) {
      return {
        compilerAvailable: true,
        compiled: false,
        compileStderr:
          compileRes.stderr.trim() ||
          "Biên dịch thất bại (Compile Error).",
        compileTimeMs: compileRes.timeMs,
        results: [],
      };
    }

    const limitMs = Math.min(Math.max(params.timeLimitMs ?? 2000, 500), 4000);
    const results: TestCaseRunResult[] = [];

    for (let i = 0; i < params.testCases.length; i++) {
      const tc = params.testCases[i];
      const execRes = await runExecFile(binPath, [], {
        input: tc.input,
        timeoutMs: limitMs,
      });

      let verdict: TestCaseRunResult["verdict"] = "EXECUTED";
      if (execRes.timedOut) {
        verdict = "TIME_LIMIT";
      } else if (execRes.exitCode !== 0) {
        verdict = "RUNTIME_ERROR";
      } else if (tc.expectedOutput !== undefined) {
        verdict =
          normalizeOutput(execRes.stdout) === normalizeOutput(tc.expectedOutput)
            ? "PASSED"
            : "WRONG_ANSWER";
      }

      results.push({
        index: i + 1,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: execRes.stdout,
        stderr: execRes.stderr,
        exitCode: execRes.exitCode,
        timeMs: execRes.timeMs,
        verdict,
      });
    }

    return {
      compilerAvailable: true,
      compiled: true,
      compileStderr: compileRes.stderr.trim(),
      compileTimeMs: compileRes.timeMs,
      results,
    };
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}
