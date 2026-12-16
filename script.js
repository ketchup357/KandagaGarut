document.addEventListener('DOMContentLoaded', function () {

  // 1. Tombol "Kembali ke atas"
  var tombol = document.getElementById('keAtas');
  
  if (tombol) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        tombol.classList.add('tampil');
      } else {
        tombol.classList.remove('tampil');
      }
    });

    tombol.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. Judul tab browser dinamis
  function ubahJudul() {
    var id = location.hash.slice(1) || 'home';
    var halaman = document.getElementById(id);
    var judul = halaman ? halaman.querySelector('h2.judul') : null;
    
    document.title = (judul && id !== 'home')
      ? judul.textContent + ' - KandagaGARUT'
      : 'KandagaGARUT - Wisata, Kuliner, Budaya, Sejarah & Kearifan Lokal';
  }
  
  window.addEventListener('hashchange', ubahJudul);
  ubahJudul();

  // 3. Tahun di footer otomatis
  var tahun = document.getElementById('tahun');
  if (tahun) {
    tahun.textContent = new Date().getFullYear();
  }

  // 4. Fitur On/Off Musik via ikon speaker
  var tombolMusik = document.getElementById('tombol-musik');
  var laguLatar = document.getElementById('lagu-latar');

  if (tombolMusik && laguLatar) {
    // Samakan tampilan tombol dengan status lagu
    function perbaruiTombol() {
      var nyala = !laguLatar.paused;
      var label = nyala ? 'Matikan musik' : 'Nyalakan musik';
      tombolMusik.classList.toggle('nyala', nyala);
      tombolMusik.setAttribute('aria-pressed', nyala);
      tombolMusik.setAttribute('aria-label', label);
      tombolMusik.title = label;
    }

    tombolMusik.addEventListener('click', function () {
      if (laguLatar.paused) {
        laguLatar.play().catch(function (err) {
          console.error('Musik gagal diputar:', err);
          perbaruiTombol();
        });
      } else {
        laguLatar.pause();
      }
    });

    laguLatar.addEventListener('play', perbaruiTombol);
    laguLatar.addEventListener('pause', perbaruiTombol);
  }

});
