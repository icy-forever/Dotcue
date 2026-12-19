import { expect, it } from 'vitest';
import { parseProgressDuration, parseVideoInfo } from './probe';

// FFmpeg 9.1 on Windows, lavfi testsrc2=s=320x180:d=1.4, libx264.
const sample = `Input #0, mov,mp4,m4a,3gp,3g2,mj2, from '.tmp/probe.mp4':
  Metadata:
    major_brand     : isom
    minor_version   : 512
    compatible_brands: isomiso2avc1mp41
    encoder         : Lavf63.16.100
  Duration: 00:00:01.40, start: 0.000000, bitrate: 235 kb/s
  Stream #0:0[0x1](und): Video: h264 (High) (avc1 / 0x31637661), yuv420p(progressive), 320x180 [SAR 1:1 DAR 16:9], 228 kb/s, 25 fps, 25 tbr, 12800 tbn (default)
    Metadata:
      handler_name    : VideoHandler
      encoder         : Lavc63.24.100 libx264
At least one output file must be specified`;

it('reads the first video, ignoring codec tags, metadata and subsequent streams', () => {
  const next = '\n  Stream #0:1: Video: h264, yuv420p, 1280x720, 60 fps';
  expect(parseVideoInfo((sample + next).replaceAll('\n', '\r\n'))).toEqual({ w: 320, h: 180, duration: 1.4 });
  expect(parseVideoInfo(sample.replace('00:00:', '12:03:')).duration).toBeCloseTo(43381.4);
});

it('uses the last stream copy timestamp for an unknown duration', () => {
  expect(parseVideoInfo(sample.replace('00:00:01.40', 'N/A')).duration).toBeUndefined();
  expect(parseProgressDuration('out_time_us=2000\r\nprogress=continue\r\nout_time_us=1450000\r\nprogress=end')).toBe(1.45);
  for (const v of ['0', '-100', 'N/A', '']) expect(() => parseProgressDuration('out_time_us=' + v)).toThrow();
});

it('rejects partial, malformed, missing or oversized streams', () => {
  for (const invalid of ['', sample.replace('Video:', 'Audio:'), sample.replace('320x180', '32768x8'),
    sample.replace('00:00:01.40', '00:00:00.00'), sample.replace('Duration:', 'Time:')]) {
    expect(() => parseVideoInfo(invalid)).toThrow();
  }
});
