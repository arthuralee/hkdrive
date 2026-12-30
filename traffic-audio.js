import {clamp} from './net.js';

const taper = value => {
  const x = clamp(value, 0, 1);
  return x * x * (3 - 2 * x);
};

function tramBell(ctx) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.78), ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  const partials = [[748, 0.19, 7.2], [1332, 0.31, 12], [1915, 0.21, 17], [2590, 0.12, 27], [3416, 0.07, 42]];
  const strikes = [0, 0.142];
  for (let i = 0; i < samples.length; i++) {
    let signal = 0;
    for (const strike of strikes) {
      const time = i / ctx.sampleRate - strike;
      if (time < 0) continue;
      const attack = Math.min(1, time * 900);
      for (const [hz, gain, decay] of partials) {
        signal += attack * gain * Math.sin(2 * Math.PI * hz * time) * Math.exp(-time * decay);
      }
    }
    samples[i] = signal * 0.68;
  }
  return buffer;
}

export function trafficAudio(ctx, output, noise) {
  const wave = harmonics => ctx.createPeriodicWave(new Float32Array(harmonics.length), new Float32Array(harmonics));
  const carWave = wave([0, 0.64, 0.88, 0.45, 0.37, 0.15, 0.16, 0.09]);
  const busWave = wave([0, 0.84, 0.35, 0.6, 0.18, 0.35, 0.18, 0.11, 0.07, 0.08]);
  const railWave = wave([0, 0.17, 0.39, 0.06, 0.14, 0.04, 0.11]);

  function voice(isTram, index) {
    const pan = ctx.createStereoPanner();
    const reach = ctx.createGain();
    reach.gain.value = 0;
    reach.connect(pan).connect(output);

    const air = ctx.createBiquadFilter();
    air.type = 'lowpass';
    air.Q.value = 0.25;
    air.connect(reach);

    const motor = ctx.createOscillator();
    motor.setPeriodicWave(isTram ? railWave : carWave);
    const tone = ctx.createGain();
    tone.gain.value = 0;
    motor.connect(tone).connect(air);
    motor.start();

    const rolling = ctx.createBufferSource();
    rolling.buffer = noise;
    rolling.loop = true;
    const road = ctx.createBiquadFilter();
    road.type = 'bandpass';
    road.Q.value = isTram ? 0.92 : 0.66;
    const texture = ctx.createGain();
    texture.gain.value = 0;
    rolling.connect(road).connect(texture).connect(air);
    rolling.start(0, noise.duration * (index + 0.5) / 8);
    return {pan, reach, air, motor, tone, rolling, road, texture, key: null, bus: false, bell: null};
  }

  const roadVoices = Array.from({length: 5}, (_, id) => voice(false, id));
  const railVoices = Array.from({length: 2}, (_, id) => voice(true, id + 5));
  let elapsed = 0;
  let sampleTime = 0;
  let lastUnder;
  let nextBell = 4;
  let bellBuffer;

  function playBell(voice, now) {
    bellBuffer ??= tramBell(ctx);
    const source = ctx.createBufferSource();
    source.buffer = bellBuffer;
    const level = ctx.createGain();
    level.gain.value = 0.58;
    source.connect(level).connect(voice.reach);
    source.onended = () => {
      source.disconnect();
      level.disconnect();
      if (voice.bell === source) voice.bell = null;
    };
    source.start(now);
    voice.bell = source;
  }

  function updateGroup(pool, sources, listener, isTram, under, now) {
    const nearby = [];
    for (const item of sources) {
      const bus = item.kind === 'bus';
      if (!isTram && (item.parked || !item.model?.visible || !!item.e?.r.tunnel !== under)) continue;
      const range = isTram || bus ? 75 : 62;
      const dx = item.x - listener.x;
      const dz = item.z - listener.z;
      const square = dx * dx + dz * dz;
      if (square >= range * range) continue;
      const key = isTram ? item.id : item;
      const current = pool.find(voice => voice.key === key);
      const distance = Math.sqrt(square);
      nearby.push({item, key, distance, dx, dz, range, bus, voice: current,
        rank: distance / range - (current ? 0.065 : 0)});
    }
    const selected = nearby.sort((a, b) => a.rank - b.rank).slice(0, pool.length);
    const retained = new Set(selected.map(entry => entry.voice));
    for (const voice of pool) {
      if (retained.has(voice)) continue;
      voice.key = null;
      voice.reach.gain.setTargetAtTime(0, now, 0.055);
      if (voice.bell) {
        voice.bell.stop(now);
        voice.bell = null;
      }
    }

    for (const entry of selected) {
      const {item, key, distance, dx, dz, range, bus} = entry;
      const voice = entry.voice || pool.find(voice => voice.key === null);
      const speed = isTram ? item.speed : Math.abs(item.v);
      const radial = Math.max(1.5, distance);
      const movedX = item.x - voice.x;
      const movedZ = item.z - voice.z;
      const moved = Math.hypot(movedX, movedZ);
      const movingTram = isTram && entry.voice && moved > 0.002 && moved < 4;
      const vx = isTram ? (movingTram ? speed * movedX / moved : 0) : item.vx;
      const vz = isTram ? (movingTram ? speed * movedZ / moved : 0) : item.vz;
      const approach = (dx * (listener.vx - vx) + dz * (listener.vz - vz)) / radial;
      const doppler = 343 / (343 - clamp(approach, -55, 55));
      const pan = clamp((dx * listener.rightX + dz * listener.rightZ) / Math.max(3, distance), -0.88, 0.88);
      const level = taper(1 - distance / range) / (1 + distance / (isTram || bus ? 13 : 9));
      const velocity = clamp(speed / (isTram ? 10 : 15), 0, 1.2);
      const pitch = isTram ? 40 + speed * 7 : bus ? 28 + speed * 1.35 : 36 + speed * 2.15;

      if (!isTram && voice.bus !== bus) {
        voice.motor.setPeriodicWave(bus ? busWave : carWave);
        voice.bus = bus;
      }
      voice.key = key;
      voice.x = item.x;
      voice.z = item.z;
      voice.pan.pan.setTargetAtTime(pan, now, 0.06);
      const baseLevel = isTram ? 0.15 : bus ? 0.20 : 0.16;
      voice.reach.gain.setTargetAtTime(level * baseLevel, now, 0.065);
      voice.air.frequency.setTargetAtTime(660 + 3300 * level, now, 0.09);
      voice.motor.frequency.setTargetAtTime(pitch * doppler, now, 0.11);
      voice.tone.gain.setTargetAtTime(isTram ? 0.14 * velocity : 0.23 + 0.17 * velocity, now, 0.09);
      voice.rolling.playbackRate.setTargetAtTime(doppler * (0.84 + 0.27 * velocity), now, 0.09);
      voice.road.frequency.setTargetAtTime(isTram ? 580 + 510 * velocity : (bus ? 260 : 450) + 500 * velocity, now, 0.12);
      voice.texture.gain.setTargetAtTime(isTram ? 0.57 * velocity : 0.04 + 0.44 * velocity, now, 0.09);

      if (isTram && speed > 3 && distance < 19 && approach > 0.3 && elapsed >= nextBell) {
        playBell(voice, now);
        nextBell = elapsed + 17 + ((elapsed * 3.71) % 11);
      }
    }
  }

  return (player, cars, trams, angle, under, dt) => {
    elapsed += dt;
    sampleTime += dt;
    if (sampleTime < 1 / 30 && under === lastUnder) return;
    sampleTime = 0;
    lastUnder = under;
    const listener = {
      x: player.x, z: player.z,
      vx: player.v * Math.sin(player.ang), vz: -player.v * Math.cos(player.ang),
      rightX: Math.cos(angle), rightZ: Math.sin(angle),
    };
    const now = ctx.currentTime;
    updateGroup(roadVoices, cars, listener, false, under, now);
    updateGroup(railVoices, under ? [] : trams, listener, true, under, now);
  };
}
