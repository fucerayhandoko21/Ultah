"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "./config";
import { mulaiLagu } from "./lagu";

const WARNA = ["#ffd166", "#ff7aa2", "#ffffff", "#b79cff", "#7ee8c7"];

function sisaWaktu() {
  return Math.max(0, new Date(config.tanggal).getTime() - Date.now());
}

function Konfeti({ pemicu }) {
  const [potongan, setPotongan] = useState([]);

  useEffect(() => {
    if (!pemicu) return;
    setPotongan(
      Array.from({ length: 120 }, (_, i) => ({
        id: `${pemicu}-${i}`,
        kiri: Math.random() * 100,
        jeda: Math.random() * 0.8,
        lama: 2.5 + Math.random() * 2,
        warna: WARNA[i % WARNA.length],
      }))
    );
    const t = setTimeout(() => setPotongan([]), 5500);
    return () => clearTimeout(t);
  }, [pemicu]);

  return (
    <div className="konfeti" aria-hidden="true">
      {potongan.map((p) => (
        <i
          key={p.id}
          style={{
            left: `${p.kiri}%`,
            background: p.warna,
            animationDelay: `${p.jeda}s`,
            animationDuration: `${p.lama}s`,
          }}
        />
      ))}
    </div>
  );
}

function HitungMundur({ sisa }) {
  const detik = Math.floor(sisa / 1000);
  const bagian = [
    ["Hari", Math.floor(detik / 86400)],
    ["Jam", Math.floor(detik / 3600) % 24],
    ["Menit", Math.floor(detik / 60) % 60],
    ["Detik", detik % 60],
  ];
  return (
    <main className="layar">
      <p className="kecil">Ada kejutan untuk {config.panggilan}</p>
      <h1>Sebentar lagi…</h1>
      <div className="waktu">
        {bagian.map(([label, nilai]) => (
          <div key={label}>
            <b>{String(nilai).padStart(2, "0")}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <p>Halaman ini akan terbuka sendiri tepat saat hari spesialmu tiba.</p>
    </main>
  );
}

function Kue({ onSelesai }) {
  const [mati, setMati] = useState(() => Array(config.umur).fill(false));
  const jumlahMati = mati.filter(Boolean).length;
  const semuaMati = jumlahMati === config.umur;

  useEffect(() => {
    if (semuaMati) onSelesai();
  }, [semuaMati]);

  return (
    <section>
      <h2>Tiup lilinnya</h2>
      <p>Buat satu permohonan, lalu sentuh lilinnya satu per satu.</p>

      <div className="kue">
        <div className="lilin-lilin">
          {mati.map((padam, i) => (
            <button
              key={i}
              className={padam ? "lilin padam" : "lilin"}
              aria-label={`Lilin ${i + 1}${padam ? " (padam)" : ""}`}
              onClick={() => setMati((m) => m.map((v, j) => (j === i ? true : v)))}
            />
          ))}
        </div>
        <div className="lapis atas" />
        <div className="lapis bawah">
          <span>{config.umur}</span>
        </div>
      </div>

      <p aria-live="polite">
        {semuaMati
          ? "Yeay! Semoga permohonanmu terkabul."
          : `${jumlahMati} dari ${config.umur} lilin sudah padam`}
      </p>
      <button
        className="tombol"
        onClick={() => setMati(Array(config.umur).fill(!semuaMati))}
      >
        {semuaMati ? "Nyalakan lagi" : "Tiup semua"}
      </button>
    </section>
  );
}

export default function Page() {
  const [sisa, setSisa] = useState(null);
  const [pratinjau, setPratinjau] = useState(false);
  const [dibuka, setDibuka] = useState(false);
  const [pesta, setPesta] = useState(0);
  const [putar, setPutar] = useState(false);
  const hentikan = useRef(null);

  useEffect(() => () => hentikan.current?.(), []);

  useEffect(() => {
    setPratinjau(new URLSearchParams(window.location.search).has("preview"));
    setSisa(sisaWaktu());
    const t = setInterval(() => setSisa(sisaWaktu()), 500);
    return () => clearInterval(t);
  }, []);

  const rayakan = () => setPesta((n) => n + 1);

  function musik() {
    if (hentikan.current) {
      hentikan.current();
      hentikan.current = null;
      setPutar(false);
    } else {
      hentikan.current = mulaiLagu();
      setPutar(true);
    }
  }

  if (sisa === null) return null;
  if (sisa > 0 && !pratinjau) return <HitungMundur sisa={sisa} />;

  return (
    <>
      <Konfeti pemicu={pesta} />
      {!dibuka ? (
        <main className="layar">
          <p className="kecil">23 Desember</p>
          <h1>Untuk {config.panggilan}</h1>
          <p>Ada sesuatu yang spesial buat kamu.</p>
          <button
            className="tombol"
            onClick={() => {
              setDibuka(true);
              rayakan();
              musik();
            }}
          >
            Buka hadiahmu
          </button>
        </main>
      ) : (
        <main>
          <header className="layar">
            <div className="angka">{config.umur}</div>
            <p className="kecil">Selamat ulang tahun</p>
            <h1>{config.nama}</h1>
            <button className="tombol" onClick={rayakan}>Rayakan lagi</button>
          </header>

          <section className="surat">
            <h2>Sepucuk surat</h2>
            {config.surat.map((p) => <p key={p}>{p}</p>)}
            <p className="ttd">{config.pengirim}</p>
          </section>

          {config.foto.length > 0 && (
            <section>
              <h2>Hadiah kecil untukmu</h2>
              <div className="galeri">
                {config.foto.map((f) => (
                  <figure key={f.file}>
                    <img src={f.file} alt={f.keterangan} />
                    <figcaption>{f.keterangan}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2>Doa untukmu</h2>
            <div className="harapan">
              {config.harapan.map((h) => (
                <article key={h.judul}>
                  <h3>{h.judul}</h3>
                  <p>{h.isi}</p>
                </article>
              ))}
            </div>
          </section>

          <Kue onSelesai={rayakan} />

          <footer>Selamat bertambah usia, {config.panggilan} ♥</footer>

          <button className="tombol musik" onClick={musik}>
            {putar ? "Jeda lagu" : "Putar lagu"}
          </button>
        </main>
      )}
    </>
  );
}
