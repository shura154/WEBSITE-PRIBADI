 const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    })
      // Masukkan nomor WhatsApp kamu
  const phoneNumber = "+6282248536718"; // ganti dengan nomor kamu
  document.getElementById("waLink").href = "https://web.whatsapp.com/";{+6282248536718}
