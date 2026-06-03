document.addEventListener("DOMContentLoaded", function () {
  // 1. Ambil semua seksi atau elemen besar yang ingin diberi efek muncul (reveal)
  // Kamu bisa menambahkan kelas 'reveal-element' ini langsung di tag HTML seksi webmu
  const sectionsToReveal = document.querySelectorAll(
    '.tools-section, .experience-section, .contact-section, .hero-section'
  );

  // 2. Berikan kelas dasar '.reveal-element' ke setiap seksi secara otomatis melalui JS
  sectionsToReveal.forEach(section => {
    section.classList.add('reveal-element');
  });

  // 3. Konfigurasi Intersection Observer
  const observerOptions = {
    root: null,         // Menggunakan viewport browser sebagai area deteksi
    rootMargin: '0px',  // Jarak margin area deteksi
    threshold: 0.15     // Elemen akan muncul jika 15% dari bagiannya sudah terlihat di layar
  };

  // 4. Fungsi callback ketika elemen masuk ke dalam layar
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Tambahkan kelas 'active' untuk memicu animasi CSS muncul
        entry.target.classList.add('active');
        
        // Unobserve digunakan agar setelah elemen muncul sekali, kinerjanya berhenti 
        // sehingga saat di-scroll naik-turun lagi tidak akan berkedip ulang
        observer.unobserve(entry.target);
      }
    });
  };

  // 5. Jalankan observer
  const imageObserver = new IntersectionObserver(revealCallback, observerOptions);
  
  sectionsToReveal.forEach(section => {
    imageObserver.observe(section);
  });
});