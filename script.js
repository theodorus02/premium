function contactWA(topik){
    const number = "6281377033153"; // ganti nomor kamu
    const message = `Halo, saya tertarik mendiskusikan ${topik}.`;
    window.location.href =
      "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }
  