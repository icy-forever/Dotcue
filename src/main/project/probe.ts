// FFmpeg prints input information to stderr when no output was specified.
// Limit matches to actual stream headers: metadata may contain resolution-like text.
export function parseVideoInfo(stderr: string) {
  const video = /^\s*Stream #\d+:\d+[^\r\n]*?: Video: (.+)$/m.exec(stderr)?.[1] ?? '';
  const dimensions = /,\s*(\d+)x(\d+)(?=[\s,]|$)/.exec(video);
  const w = Number(dimensions?.[1]), h = Number(dimensions?.[2]);
  if (!w || !h || w > 16384 || h > 16384) throw new Error('No valid video stream');
  const stamp = /^\s*Duration: (N\/A|\d+:[0-5]\d:[0-5]\d(?:\.\d+)?)(?=,|\s|$)/m.exec(stderr)?.[1];
  if (stamp === 'N/A') return { w, h, duration: undefined };
  const duration = stamp?.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  if (!duration || !Number.isFinite(duration)) throw new Error('Invalid media duration');
  return { w, h, duration };
}

export function parseProgressDuration(progress: string): number {
  const last = Array.from(progress.matchAll(/^out_time_us=(.*)$/gm)).at(-1)?.[1];
  const seconds = Number(last) / 1_000_000;
  if (!Number.isFinite(seconds) || seconds <= 0) throw new Error('No video timestamp');
  return seconds;
}
