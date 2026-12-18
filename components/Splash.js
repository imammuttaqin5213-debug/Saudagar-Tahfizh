import Lambang from './Lambang';
import Sabuk from './Sabuk';

// Menghitung halaman, font, dan setiap foto yang benar-benar selesai dimuat.
// Yang tampil mengejar hitungan itu dengan halus, tidak pernah mendahuluinya.
// Ditulis sebaris supaya jalan sebelum React siap. Paling lama 10 detik, lalu halaman tetap dibuka.
const MUAT = `(function(){
var teks=document.getElementById('persen'),sabuk=document.getElementById('sabuk-muat'),selesai=0,total=0,tampil=0,lalu=performance.now();
function buka(){document.documentElement.dataset.selesai=''}
function maju(){selesai++}
function gambar(kini){
var target=total?selesai/total:0,dt=Math.max(0,Math.min(kini-lalu,40));lalu=kini;
tampil+=Math.min((target-tampil)*(1-Math.exp(-dt/160)),dt*.0011);
if(target===1&&tampil>.995)tampil=1;
teks.textContent=Math.floor(tampil*100)+'%';
sabuk.style.clipPath='inset(0 '+(100-tampil*100)+'% 0 0)';
if(tampil<1)requestAnimationFrame(gambar);else setTimeout(buka,Math.max(250,1500-kini))}
requestAnimationFrame(gambar);
document.addEventListener('DOMContentLoaded',function(){
var foto=[].slice.call(document.images);total=foto.length+2;maju();
document.fonts.ready.then(maju);
foto.forEach(function(f){if(f.complete)maju();else{f.addEventListener('load',maju,{once:true});f.addEventListener('error',maju,{once:true})}});
});
setTimeout(buka,10000)})()`;

export default function Splash() {
  return (
    <>
      <div className="splash" aria-hidden="true">
        <div className="splash-isi">
          <Lambang className="lambang" />
          <p>Saudagar Tahfidz 20</p>
          <span id="persen" suppressHydrationWarning>0%</span>
        </div>
        <div className="sabuk">
          <Sabuk />
          <div id="sabuk-muat" suppressHydrationWarning><Sabuk emas /></div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: MUAT }} />
    </>
  );
}
