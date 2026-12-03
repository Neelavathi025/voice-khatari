const DEFAULT_MODEL_ID = "onnx-community/whisper-tiny";
const CACHE_NAME = "transformers-cache";

let workerInstance = null;
let requestCounter = 0;
const pendingRequests = new Map();
let activeProgressHandler = null;

function getWorker() {
  if (!workerInstance) {
    workerInstance = new Worker(new URL("../workers/whisperWorker.js", import.meta.url), {
      type: "module",
    });

    workerInstance.addEventListener("message", (event) => {
      const { id, type, progress, text, error, modelId } = event.data || {};
      if (type === "progress") {
        activeProgressHandler?.(progress);
        return;
      }

      const pending = pendingRequests.get(id);
      if (!pending) return;
      pendingRequests.delete(id);

      if (type === "error") {
        pending.reject(new Error(error || "Offline voice recognition failed."));
      } else {
        pending.resolve({ type, text, modelId });
      }
    });

    workerInstance.addEventListener("error", (event) => {
      for (const [, pending] of pendingRequests) {
        pending.reject(new Error(event?.message || "Voice worker encountered an error."));
      }
      pendingRequests.clear();
    });
  }
  return workerInstance;
}

function sendWorkerMessage(payload, onProgress) {
  return new Promise((resolve, reject) => {
    const id = ++requestCounter;
    activeProgressHandler = onProgress || null;
    pendingRequests.set(id, { resolve, reject });
    getWorker().postMessage({ ...payload, id });
  });
}

export async function isWhisperModelCached() {
  if (typeof window === "undefined" || !("caches" in window)) return false;
  try {
    const cache = await window.caches.open(CACHE_NAME);
    const keys = await cache.keys();
    return keys.some((req) => req.url.includes("whisper") && req.url.includes(".onnx"));
  } catch {
    return false;
  }
}

export async function clearWhisperModelCache() {
  if (typeof window === "undefined" || !("caches" in window)) return;
  await window.caches.delete(CACHE_NAME);
}

export async function preloadWhisperModel(onProgress, modelId = DEFAULT_MODEL_ID) {
  return sendWorkerMessage({ type: "load", modelId }, onProgress);
}

export async function transcribeAudioOffline(audioFloat32, language, onProgress, modelId = DEFAULT_MODEL_ID) {
  const cached = await isWhisperModelCached();
  if (!cached && typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error(
      "Offline voice model is not downloaded yet. Connect once to download it, or type your command below."
    );
  }
  const res = await sendWorkerMessage(
    { type: "transcribe", audio: audioFloat32, language, modelId },
    onProgress
  );
  return res.text || "";
}
