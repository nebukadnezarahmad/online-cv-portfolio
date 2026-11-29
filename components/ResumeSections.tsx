export default function ResumeSections() {
  return (
    <>
      <section
        className="section container"
        id="pendidikan"
        aria-labelledby="education-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Pendidikan</p>
            <h2 id="education-title">Riwayat pendidikan saya.</h2>
          </div>
        </div>
        <div className="education-grid">
          <article className="education-card">
            <span className="education-icon" aria-hidden="true">
              ↗
            </span>
            <div>
              <p className="date">September 2025 – Sekarang</p>
              <h3>S1 Teknik Informatika</h3>
              <p className="organization">Institut Teknologi PLN · Jakarta</p>
              <p>Mahasiswa Program Ikatan Kerja PLN Group.</p>
            </div>
          </article>
          <article className="education-card">
            <span className="education-icon" aria-hidden="true">
              ↗
            </span>
            <div>
              <p className="date">Juni 2022 – Mei 2025</p>
              <h3>SMA Negeri Sumatera Selatan</h3>
              <p className="organization">Palembang</p>
              <p>
                Boarding School berasrama dengan Beasiswa penuh selama tiga
                tahun dari Pemerintah Provinsi Sumatera Selatan.
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
