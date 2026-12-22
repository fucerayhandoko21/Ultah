// Melodi "Happy Birthday to You" dimainkan langsung oleh browser, tanpa file MP3.
const NADA = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const MELODI = "G4:.75 G4:.25 A4:1 G4:1 C5:1 B4:2 G4:.75 G4:.25 A4:1 G4:1 D5:1 C5:2 G4:.75 G4:.25 G5:1 E5:1 C5:1 B4:1 A4:2 F5:.75 F5:.25 E5:1 C5:1 D5:1 C5:3";
const KETUK = 0.5; // detik per ketukan

export function mulaiLagu() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  let timer;

  function main() {
    let waktu = ctx.currentTime + 0.1;
    for (const not of MELODI.split(" ")) {
      const [nama, lama] = not.split(":");
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const durasi = Number(lama) * KETUK;
      osc.type = "triangle";
      osc.frequency.value = NADA[nama];
      gain.gain.setValueAtTime(0.0001, waktu);
      gain.gain.exponentialRampToValueAtTime(0.2, waktu + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, waktu + durasi);
      osc.connect(gain).connect(ctx.destination);
      osc.start(waktu);
      osc.stop(waktu + durasi);
      waktu += durasi;
    }
    timer = setTimeout(main, (waktu - ctx.currentTime + 1.5) * 1000);
  }

  ctx.resume();
  main();

  return () => {
    clearTimeout(timer);
    ctx.close();
  };
}
