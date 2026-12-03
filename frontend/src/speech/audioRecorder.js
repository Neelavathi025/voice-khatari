/**
 * Records microphone audio locally and converts it to 16kHz mono Float32Array
 * for on-device Whisper WebAssembly transcription. No audio leaves the device.
 */
export async function startMicRecording() {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error("Microphone access is not supported in this browser.");
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: true,
      noiseSuppression: true,
    },
  });

  const mimeTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  const supportedMime = mimeTypes.find((m) => window.MediaRecorder?.isTypeSupported?.(m));
  const recorder = supportedMime
    ? new MediaRecorder(stream, { mimeType: supportedMime })
    : new MediaRecorder(stream);

  const chunks = [];
  recorder.addEventListener("dataavailable", (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  });

  const stopTracks = () => {
    stream.getTracks().forEach((track) => track.stop());
  };

  recorder.start(250);

  return {
    stop: () =>
      new Promise((resolve, reject) => {
        recorder.addEventListener(
          "stop",
          async () => {
            try {
              stopTracks();
              const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
              const pcm16k = await decodeBlobTo16kMono(blob);
              resolve(pcm16k);
            } catch (err) {
              reject(err);
            }
          },
          { once: true }
        );
        if (recorder.state !== "inactive") {
          recorder.stop();
        }
      }),
    cancel: () => {
      try {
        if (recorder.state !== "inactive") recorder.stop();
      } finally {
        stopTracks();
      }
    },
  };
}

async function decodeBlobTo16kMono(blob) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    throw new Error("Web Audio API is not supported in this browser.");
  }

  const arrayBuffer = await blob.arrayBuffer();
  const audioCtx = new AudioCtx({ sampleRate: 16000 });

  try {
    const decoded = await audioCtx.decodeAudioData(arrayBuffer);
    const channelCount = decoded.numberOfChannels;
    const length = decoded.length;
    const mono = new Float32Array(length);

    for (let ch = 0; ch < channelCount; ch++) {
      const data = decoded.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        mono[i] += data[i] / channelCount;
      }
    }

    if (decoded.sampleRate === 16000) {
      return mono;
    }

    const targetLength = Math.ceil(decoded.duration * 16000);
    const offlineCtx = new OfflineAudioContext(1, targetLength, 16000);
    const buffer = offlineCtx.createBuffer(1, mono.length, decoded.sampleRate);
    buffer.copyToChannel(mono, 0);
    const src = offlineCtx.createBufferSource();
    src.buffer = buffer;
    src.connect(offlineCtx.destination);
    src.start(0);
    const rendered = await offlineCtx.startRendering();
    return rendered.getChannelData(0);
  } finally {
    await audioCtx.close().catch(() => {});
  }
}
