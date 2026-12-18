import Dana from '../components/Dana';
import IkonInstagram from '../components/IkonInstagram';
import Flyer from '../components/Flyer';
import Gerak from '../components/Gerak';
import Kabut from '../components/Kabut';
import Kata from '../components/Kata';
import Lambang from '../components/Lambang';
import Navigasi from '../components/Navigasi';
import Sabuk from '../components/Sabuk';

const INSTAGRAM = 'https://www.instagram.com/saudagar.tahfizh20/';

const PAKET = [
  ['Buku satuan', 'Tahfizhul Qur’an atau Muda Kaya Itu Nyunnah', 'Rp50.000'],
  ['Paket dua buku', 'Termasuk 2 kelas lanjutan Qur’anic Parenting', 'Rp100.000'],
  ['Sedekah mushaf', 'Mushaf hafalan Al-Hifz untuk penghafal Al-Qur’an', 'mulai Rp100.000'],
  ['Sedekah paket lengkap', 'Satu Al-Qur’an dan satu buku', 'mulai Rp150.000'],
];

const TOKOH = [
  ['H. Taj Yasin Maimoen', 'Wakil Gubernur Jawa Tengah', 'tajyasin'],
  ['Ustadz Luqmanulhakim', 'Pendakwah nasional', 'luqman'],
  ['Ustadz Abdul Somad', 'Pendakwah nasional', 'somad'],
  ['Ustadz Salim A. Fillah', 'Pendakwah nasional', 'salim'],
  ['Ustadz Felix Siauw', 'Pendakwah nasional', 'felix'],
  ['Ustadz Handy Bonny', 'Pendakwah nasional', 'handy'],
  ['Indadari Mindrayanti', 'Pendakwah muslimah nasional', 'indadari'],
  ['Chiki Fawzi', 'Influencer, aktivis muslimah', 'chiki'],
];

export default function Beranda() {
  return (
    <>
      <Gerak />
      <Navigasi />
      <main>
      <section className="hero" id="awal">
        <div className="isi">
          <div>
            <h1><span>Saudagar</span> <span>Tahfidz 20</span></h1>
            <p>Menghafal Quran, belajar dagang, menjemput Haramain.</p>
          </div>
          <Lambang className="lambang" role="img" aria-label="Lambang Saudagar Tahfidz 20" />
        </div>
        <Dana />
      </section>

      <section className="bagian" id="angkatan">
        <div className="isi angkatan">
          <div>
            <h2 className="gerak"><Kata>Kami, satu angkatan</Kata></h2>
            <p className="pembuka">Menghafal bersama, berjualan bersama, dan insyaAllah berangkat ke Haramain bersama.</p>
            <a className="tombol" href={INSTAGRAM} target="_blank" rel="noopener"><IkonInstagram />Ikuti kami di Instagram</a>
          </div>
          <div className="bingkai"><img src="/img/angkatan.webp" alt="Foto bersama santri angkatan Saudagar Tahfidz 20" width="820" height="655" /></div>
        </div>
      </section>

      <section className="kolab">
        <Kabut />
        <div className="isi">
          <h2 className="gerak"><Kata>Berkolaborasi dengan Evolve Gen</Kata></h2>
          <div className="kolab-logo">
            <figure className="logo-saudagar">
              <Lambang aria-hidden="true" />
              <figcaption><b>Saudagar</b><span>Tahfidz 20</span><small>Menghafal Quran, belajar dagang, menjemput Haramain</small></figcaption>
            </figure>
            <span className="kali" aria-hidden="true">×</span>
            <figure className="logo-evolve"><img src="/img/evolve.png" alt="Logo Evolve Gen" width="392" height="413" /></figure>
          </div>
        </div>
      </section>

      <section className="bagian" id="perjalanan">
        <div className="isi jalan">
          <div>
            <h2 className="gerak"><Kata>Dua tahun menuju Tanah Suci</Kata></h2>
            <p className="pembuka">Kami santri penghafal Quran yang mencari biaya berangkat dengan berdagang. Total yang kami kejar Rp370 juta.</p>
          </div>
            <ol className="tahap">
              <li className="lewat"><time>Agustus–Oktober 2026</time><h3>Belajar, lalu turun berjualan</h3><p>Empat kali mentoring dan jualan langsung di lapangan.</p></li>
              <li><time>Desember 2026</time><h3>Optimasi Liburan &amp; Parenting Days</h3><p>Paket buku, sedekah Al-Qur’an, dan Webinar Birrul Walidain.</p></li>
              <li><time dateTime="2028-03">Maret 2028</time><h3>Berangkat ke Haramain</h3><p>Dengan target dana dua tahun terpenuhi.</p></li>
            </ol>
        </div>
      </section>

      <section id="kegiatan" className="kegiatan">
        <div className="isi lapangan">
          <div>
            <h2 className="gerak"><Kata>Tiga bulan pertama di lapangan</Kata></h2>
            <h3>4 kali mentoring dan pembekalan</h3>
            <p>Mindset bisnis, optimasi WhatsApp, marketing, branding, selling, serta penjualan offline dan online.</p>
            <h3>Jualan langsung</h3>
            <p>Di Resto Sawah dan Domba Lawu, juga di pameran IIEF 2026, Padang Bulan, dan Haji Umroh.</p>
          </div>
          <div className="tumpuk">
            <div className="bingkai"><img src="/img/jual1.webp" alt="Empat santri berfoto sambil membawa kardus dagangan" width="227" height="320" /></div>
            <div className="bingkai"><img src="/img/jual3.webp" alt="Santri bersama seorang bapak yang memegang buku" width="326" height="252" /></div>
          </div>
        </div>
      </section>

      <section className="hadits">
        <figure className="isi">
          <blockquote>
            <p lang="ar" dir="rtl" className="gerak"><Kata>فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا</Kata></p>
            <p className="gerak arti">“Jika penjual dan pembeli jujur dan terbuka tentang barangnya, jual beli keduanya diberkahi.”</p>
          </blockquote>
          <figcaption>Hadits riwayat Bukhari no. 2079, dari Hakim bin Hizam</figcaption>
        </figure>
      </section>

      <section className="emas bagian tokoh berlatar" id="tokoh">
        <div className="isi">
          <h2 className="gerak"><Kata>Alhamdulillah, didukung para tokoh</Kata></h2>
          <ul>
            {TOKOH.map(([nama, peran, foto]) => <li key={nama}><span className="foto"><img src={`/tokoh/${foto}.webp`} alt="" width="480" height="600" /></span><b>{nama}</b><span>{peran}</span></li>)}
          </ul>
          <p className="kredit">
            Foto Taj Yasin Maimoen, Abdul Somad, dan Salim A. Fillah: domain publik, dari instansi pemerintah, via Wikimedia Commons.
            Foto Luqmanulhakim: Bungben pontianak, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id">CC BY-SA 4.0</a>.
            Fotonya dipotong. Foto Handy Bonny: @handy.bonny. Foto Indadari Mindrayanti milik Saudagar Tahfidz 20.
          </p>
        </div>
      </section>

      <section className="bagian">
        <div className="isi webinar">
          <div>
            <h2 className="gerak"><Kata>Webinar Qur’anic Parenting</Kata></h2>
            <p className="pembuka">Saat dunia membuat anak rapuh, Al-Qur’an menjaga jiwanya tetap kuat.</p>
            <dl className="hasil">
              <div><dt>peserta mendaftar</dt><dd>92</dd></div>
              <div><dt>laba pendapatan</dt><dd>Rp4.030.000</dd></div>
            </dl>
          </div>
          <div className="bingkai"><img src="/img/webinar.webp" alt="Slide hasil Webinar Qur’anic Parenting: 92 peserta, laba Rp4.030.000, dibagi Rp1.142.500 untuk tim Saudagar Tahfizh 20 dan Rp2.467.500 untuk tim Imshus Putri" width="1600" height="900" /></div>
        </div>
      </section>

      <section className="bagian" id="buku" style={{ paddingTop: 0 }}>
        <div className="isi buku">
          <div>
            <h2 className="gerak"><Kata>Buku dan sedekah mushaf</Kata></h2>
            <p className="pembuka">Buku bisa Anda miliki sendiri atau sedekahkan bersama mushaf untuk para santri.</p>
            <ul className="harga">
              {PAKET.map(([nama, isi, harga]) => <li key={nama}><span><strong>{nama}</strong><span>{isi}</span></span><b>{harga}</b></li>)}
            </ul>
          </div>
          <img src="/img/mushaf.webp" alt="Mushaf hafalan Al-Hifz dengan logo Saudagar Tahfidz 20 di sampulnya" width="807" height="1080" />
        </div>
      </section>

      <section className="bagian flyer-bagian">
        <Kabut />
        <div className="isi">
          <h2 className="gerak"><Kata>Flyer program kami</Kata></h2>
          <p className="pembuka">Ketuk flyer untuk melihat ukuran penuh.</p>
          <Flyer />
        </div>
      </section>

      <section className="emas bagian berlatar" id="birrul">
        <div className="isi">
          <h2 className="gerak"><Kata>Webinar Birrul Walidain</Kata></h2>
          <p className="pembuka">Saat ayah-ibu mulai lupa: berbakti sebelum pintu surga itu tertutup. Terbuka untuk umum, dengan target 500–1.000 peserta.</p>
          <ul className="narasumber">
            <li><img src="/img/nara1.webp" alt="" width="447" height="447" /><p><b>Dr. dr. Probosuseno, Sp.PD, K-Ger., FINASIM, S.E., M.M.</b>Dokter konsultan geriatri, kesehatan haji, paliatif, dan home care</p></li>
            <li><img src="/img/nara2.webp" alt="" width="481" height="481" /><p><b>KH. Syihabuddin Abdul Mu’iz, Al-Hafizh</b>Pengasuh MTQ Isy Karima, Ketua Umum YSPII</p></li>
          </ul>
          <div className="rencana">
            <div>
              <h3>Bakti, aplikasi yang akan kami luncurkan</h3>
              <p>Teman berbakti di usia senja ayah-ibu. Peserta webinar yang mengunduhnya mendapat e-book birrul walidain.</p>
              <dl className="fitur">
                <dt>Hitung Mundur Bakti</dt><dd>Perkiraan berapa kali lagi Anda akan bertemu orang tua.</dd>
                <dt>Tantangan 30 Hari Berbakti</dt><dd>Satu misi kecil setiap hari, seperti menelepon ibu.</dd>
                <dt>Doa &amp; Pengingat</dt><dd>Doa harian dan adab kepada orang tua.</dd>
                <dt>Kenali Perubahan Lansia</dt><dd>Edukasi singkat dari dokter tentang tanda pikun.</dd>
                <dt>Pengingat Obat &amp; Kontrol</dt><dd>Jadwal minum obat dan kontrol ke dokter.</dd>
              </dl>
            </div>
            <div>
              <h3>Dana yang dibutuhkan</h3>
              <table>
                <caption>Estimasi anggaran webinar dan aplikasi Bakti</caption>
                <tbody>
                  <tr><th scope="row">Honorarium 2 narasumber</th><td>Rp3.000.000</td></tr>
                  <tr><th scope="row">Moderator dan MC</th><td>Rp300.000</td></tr>
                  <tr><th scope="row">Platform webinar dan teknis</th><td>Rp750.000</td></tr>
                  <tr><th scope="row">Desain publikasi dan promosi</th><td>Rp750.000</td></tr>
                  <tr><th scope="row">Iklan dan promosi digital</th><td>Rp1.500.000</td></tr>
                  <tr><th scope="row">Pembuatan aplikasi Bakti</th><td>Rp1.000.000</td></tr>
                </tbody>
                <tfoot><tr><th scope="row">Total</th><td>Rp7.300.000</td></tr></tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bagian dukung" id="dukung">
        <Kabut />
        <Lambang className="tanda-air" aria-hidden="true" />
        <div className="isi">
          <h2 className="gerak"><Kata>Mohon doa dan dukungan Ayah Bunda</Kata></h2>
          <p className="pembuka">Dengan dukungan Ayah Bunda, insyaAllah lebih banyak kebaikan yang bisa kami hadirkan.</p>
          <div className="dua">
            <div><h3>Dukungan jaringan</h3><ul>
              <li>Kenalkan paket buku kami kepada keluarga dan komunitas Ayah Bunda.</li>
              <li>Ajak lebih banyak orang ikut sedekah Al-Qur’an dan buku.</li></ul></div>
            <div><h3>Dukungan sponsor</h3><ul>
              <li>Sponsori penyelenggaraan Webinar Birrul Walidain.</li>
              <li>Berkolaborasi dalam pembuatan aplikasi Bakti.</li></ul></div>
          </div>
          <div className="aksi">
            <a className="tombol" href="https://wa.me/6285373492327" target="_blank" rel="noopener">Hubungi admin lewat WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="ig" id="instagram">
        <div className="isi">
          <a href={INSTAGRAM} target="_blank" rel="noopener" aria-label="Ikuti @saudagar.tahfizh20 di Instagram">
            <div className="ig-teks">
              <img src="/img/logo.png" alt="" width="240" height="240" />
              <p>Ikuti perjalanan kami ke Haramain</p>
              <h2>@saudagar<wbr />.tahfizh20</h2>
              <span className="tombol"><IkonInstagram />Buka Instagram</span>
            </div>
            <div className="ig-foto">
              <img src="/img/jual1.webp" alt="" />
              <img src="/img/jual3.webp" alt="" />
              <img src="/img/angkatan.webp" alt="" />
            </div>
          </a>
        </div>
      </section>
      </main>
      <div className="sabuk"><Sabuk emas /></div>
    </>
  );
}
