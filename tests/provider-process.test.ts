import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import { EventEmitter } from "node:events";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  providerProcessExitResult,
  shutdownProviderProcess,
  spawnProviderProcess
} from "../src/providers/provider-process.js";

vi.mock("node:child_process", async (importOriginal) => ({
  ...(await importOriginal<typeof import("node:child_process")>()),
  spawn: vi.fn()
}));

const originalPlatform = process.platform;

afterEach(() => {
  Object.defineProperty(process, "platform", {
    configurable: true,
    value: originalPlatform
  });
  vi.clearAllMocks();
  vi.useRealTimers();
});

function fakeProviderChild(pid: number): ChildProcessWithoutNullStreams {
  return Object.assign(new EventEmitter(), {
    connected: true,
    kill: vi.fn(),
    pid,
    send: vi.fn(),
    stderr: {
      destroy: vi.fn()
    },
    stdin: {
      destroy: vi.fn(),
      destroyed: false,
      end: vi.fn(),
      writable: true
    },
    stdout: {
      destroy: vi.fn()
    }
  }) as unknown as ChildProcessWithoutNullStreams;
}

describe("provider process spawning", () => {
  it("does not detach the direct provider process on Windows", () => {
    Object.defineProperty(process, "platform", {
      configurable: true,
      value: "win32"
    });
    const child = {} as ChildProcessWithoutNullStreams;
    vi.mocked(spawn).mockReturnValue(child);

    expect(
      spawnProviderProcess(
        { args: ["--version"], executable: "provider.exe" },
        "C:\\workspace"
      )
    ).toBe(child);
    expect(spawn).toHaveBeenCalledWith("provider.exe", ["--version"], {
      cwd: "C:\\workspace",
      env: process.env,
      stdio: ["pipe", "pipe", "pipe"]
    });
  });

  it("runs a cancellation courtesy registered during shutdown before EOF", async () => {
    vi.useFakeTimers();
    const order: string[] = [];
    const send = vi.fn();
    const kill = vi.spyOn(process, "kill").mockImplementation(() => true);
    const child = Object.assign(new EventEmitter(), {
      connected: true,
      kill: vi.fn(),
      pid: 12_345,
      send,
      stderr: {
        destroy: vi.fn()
      },
      stdin: {
        destroy: vi.fn(),
        destroyed: false,
        end: vi.fn(() => {
          order.push("stdin-end");
        }),
        writable: true
      },
      stdout: {
        destroy: vi.fn()
      }
    }) as unknown as ChildProcessWithoutNullStreams;
    vi.mocked(spawn).mockReturnValue(child);
    const spawned = spawnProviderProcess(
      { args: ["--version"], executable: "provider" },
      "/workspace"
    );
    child.emit("message", "group-ready");

    const internalShutdown = shutdownProviderProcess(spawned);
    const cancellationShutdown = shutdownProviderProcess(
      spawned,
      () => {
        order.push("courtesy");
      },
      "cancellation"
    );
    child.emit("message", "shutdown-ready");

    await vi.advanceTimersByTimeAsync(1_250);
    await Promise.all([internalShutdown, cancellationShutdown]);
    expect(send).toHaveBeenCalledOnce();
    expect(order).toEqual(["courtesy", "stdin-end"]);

    const lateCourtesy = vi.fn();
    await shutdownProviderProcess(child, lateCourtesy);
    expect(lateCourtesy).not.toHaveBeenCalled();
    kill.mockRestore();
  });

  it("does not resolve shutdown before SIGKILL escalation completes", async () => {
    vi.useFakeTimers();
    const kill = vi.spyOn(process, "kill").mockImplementation(() => true);
    const child = Object.assign(new EventEmitter(), {
      connected: true,
      kill: vi.fn(),
      pid: 12_346,
      send: vi.fn(),
      stderr: {
        destroy: vi.fn()
      },
      stdin: {
        destroy: vi.fn(),
        destroyed: false,
        end: vi.fn(),
        writable: true
      },
      stdout: {
        destroy: vi.fn()
      }
    }) as unknown as ChildProcessWithoutNullStreams;
    vi.mocked(spawn).mockReturnValue(child);
    const spawned = spawnProviderProcess(
      { args: ["--version"], executable: "provider" },
      "/workspace"
    );
    child.emit("message", "group-ready");
    let resolved = false;
    const shutdown = shutdownProviderProcess(
      spawned,
      undefined,
      "cancellation"
    ).then(() => {
      resolved = true;
    });
    child.emit("message", "shutdown-ready");

    await vi.advanceTimersByTimeAsync(0);
    expect(resolved).toBe(false);
    await vi.advanceTimersByTimeAsync(1_249);
    expect(resolved).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await shutdown;

    expect(resolved).toBe(true);
    expect(kill.mock.calls).toEqual([
      [-12_346, "SIGTERM"],
      [-12_346, "SIGKILL"]
    ]);
    kill.mockRestore();
  });

  it("does not resolve a timed-out preparation before the group is reserved", async () => {
    vi.useFakeTimers();
    const kill = vi.spyOn(process, "kill").mockImplementation(() => true);
    const child = Object.assign(new EventEmitter(), {
      connected: true,
      kill: vi.fn(),
      pid: 12_347,
      send: vi.fn(),
      stderr: {
        destroy: vi.fn()
      },
      stdin: {
        destroy: vi.fn(),
        destroyed: false,
        end: vi.fn(),
        writable: true
      },
      stdout: {
        destroy: vi.fn()
      }
    }) as unknown as ChildProcessWithoutNullStreams;
    vi.mocked(spawn).mockReturnValue(child);
    const spawned = spawnProviderProcess(
      { args: ["--version"], executable: "provider" },
      "/workspace"
    );
    let resolved = false;
    const shutdown = shutdownProviderProcess(
      spawned,
      undefined,
      "cancellation"
    ).then(() => {
      resolved = true;
    });

    await vi.advanceTimersByTimeAsync(250);
    expect(resolved).toBe(false);

    child.emit("message", "group-ready");
    child.emit("message", "shutdown-ready");
    await vi.advanceTimersByTimeAsync(1_250);
    await shutdown;

    expect(kill.mock.calls).toEqual([
      [-12_347, "SIGTERM"],
      [-12_347, "SIGKILL"]
    ]);
    kill.mockRestore();
  });

  it("waits for a slow provider exit after a completed turn and keeps its exit", async () => {
    vi.useFakeTimers();
    const kill = vi.spyOn(process, "kill").mockImplementation(() => true);
    const child = fakeProviderChild(12_348);
    vi.mocked(spawn).mockReturnValue(child);
    const spawned = spawnProviderProcess(
      { args: ["app-server"], executable: "codex" },
      "/workspace"
    );
    child.emit("message", "group-ready");
    let resolved = false;
    const shutdown = shutdownProviderProcess(spawned).then(() => {
      resolved = true;
    });
    child.emit("message", "shutdown-ready");

    await vi.advanceTimersByTimeAsync(2_000);
    expect(resolved).toBe(false);
    expect(kill.mock.calls).toEqual([[-12_348, "SIGTERM"]]);
    child.emit("message", {
      exitCode: 0,
      signal: null,
      type: "provider-exited"
    });
    await shutdown;

    expect(kill.mock.calls).toEqual([
      [-12_348, "SIGTERM"],
      [-12_348, "SIGKILL"]
    ]);
    expect(providerProcessExitResult(spawned, null, "SIGKILL")).toEqual({
      exitCode: 0,
      signal: null
    });
    kill.mockRestore();
  });

  it("marks a completion shutdown that had to escalate to SIGKILL", async () => {
    vi.useFakeTimers();
    const kill = vi.spyOn(process, "kill").mockImplementation(() => true);
    const child = fakeProviderChild(12_349);
    vi.mocked(spawn).mockReturnValue(child);
    const spawned = spawnProviderProcess(
      { args: ["app-server"], executable: "codex" },
      "/workspace"
    );
    child.emit("message", "group-ready");
    let resolved = false;
    const shutdown = shutdownProviderProcess(spawned).then(() => {
      resolved = true;
    });
    child.emit("message", "shutdown-ready");

    await vi.advanceTimersByTimeAsync(5_249);
    expect(resolved).toBe(false);
    expect(kill.mock.calls).toEqual([[-12_349, "SIGTERM"]]);
    await vi.advanceTimersByTimeAsync(1);
    await shutdown;

    expect(kill.mock.calls).toEqual([
      [-12_349, "SIGTERM"],
      [-12_349, "SIGKILL"]
    ]);
    expect(providerProcessExitResult(spawned, null, "SIGKILL")).toEqual({
      exitCode: null,
      forcedByShutdown: true,
      signal: "SIGKILL"
    });
    kill.mockRestore();
  });

  it("does not mark a cancellation that escalates to SIGKILL", async () => {
    vi.useFakeTimers();
    const kill = vi.spyOn(process, "kill").mockImplementation(() => true);
    const child = fakeProviderChild(12_350);
    vi.mocked(spawn).mockReturnValue(child);
    const spawned = spawnProviderProcess(
      { args: ["app-server"], executable: "codex" },
      "/workspace"
    );
    child.emit("message", "group-ready");
    const shutdown = shutdownProviderProcess(
      spawned,
      undefined,
      "cancellation"
    );
    child.emit("message", "shutdown-ready");

    await vi.advanceTimersByTimeAsync(1_250);
    await shutdown;

    expect(providerProcessExitResult(spawned, null, "SIGKILL")).toEqual({
      exitCode: null,
      signal: "SIGKILL"
    });
    kill.mockRestore();
  });
});
