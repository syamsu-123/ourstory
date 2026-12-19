export const INITIAL_DEMO_DATA = {
  relationship: {
    startDate: "2023-11-12T00:00:00.000Z",
    personA: "Syamsu",
    personB: "My Love",
    anniversaryNote: "Every second with you is a gift.",
    theme: "dark"
  },
  memories: [
    {
      id: "mem-1",
      title: "Senja di Tepi Pantai",
      caption: "Duduk berdua menyaksikan matahari terbenam sambil bercerita tentang impian kita di masa depan.",
      date: "2024-01-15",
      location: "Pantai Indah Kapuk",
      imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1000&q=80",
      publicId: "demo_1",
      isFavorite: true,
      createdBy: "Syamsu",
      createdAt: "2024-01-15T18:30:00.000Z"
    },
    {
      id: "mem-2",
      title: "Kopi Pertama Berdua",
      caption: "Cangkir kopi yang mendingin karena kita terlalu asyik mengobrol berjam-jam tanpa jeda.",
      date: "2023-11-20",
      location: "Ruang Teduh Cafe",
      imageUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80",
      publicId: "demo_2",
      isFavorite: true,
      createdBy: "Syamsu",
      createdAt: "2023-11-20T16:00:00.000Z"
    },
    {
      id: "mem-3",
      title: "Hujan di Bawah Payung",
      caption: "Basah di pundak kanan dan kiri, tapi langkah kita terasa sangat hangat.",
      date: "2024-02-14",
      location: "Sudirman Walk",
      imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
      publicId: "demo_3",
      isFavorite: false,
      createdBy: "Syamsu",
      createdAt: "2024-02-14T19:00:00.000Z"
    }
  ],
  timeline: [
    {
      id: "tl-1",
      title: "Pertama Kali Menyapa",
      description: "Pesan singkat yang tak terduga menjadi pembuka kisah perjalanan kita.",
      date: "2023-10-01",
      imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-10-01T12:00:00.000Z"
    },
    {
      id: "tl-2",
      title: "Mulai Dekat & Saling Memahami",
      description: "Malam-malam panjang penuh cerita, tawa, dan rasa nyaman yang perlahan tumbuh.",
      date: "2023-10-25",
      imageUrl: "",
      createdAt: "2023-10-25T12:00:00.000Z"
    },
    {
      id: "tl-3",
      title: "You Confessed",
      description: "Hari di mana keberanian mengalahkan rasa takut, mengungkapkan semua isi hati yang tersimpan.",
      date: "2023-11-10",
      imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-11-10T20:00:00.000Z"
    },
    {
      id: "tl-4",
      title: "Officially Together ♡",
      description: "Dua hati yang sepakat untuk saling menjaga, menghargai, dan menulis cerita bersama.",
      date: "2023-11-12",
      imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-11-12T21:00:00.000Z"
    }
  ],
  letters: [
    {
      id: "let-1",
      title: "Letter #001: Terima Kasih Telah Hadir",
      content: "Hai sayang,\n\nTerima kasih sudah memilih untuk tinggal dan berjalan di sampingku. Setiap hari bersamamu terasa lebih tenang dan bermakna. Di dunia yang terkadang bising dan melelahkan, senyummu selalu menjadi tempatku pulang.\n\nAku berjanji akan terus belajar memahami, mendengarkan, dan menyayangimu di setiap fase hidup kita.\n\nSelalu milikmu,\nSyamsu ♡",
      authorId: "Syamsu",
      recipientId: "My Love",
      date: "2023-12-01",
      isPrivate: false,
      createdAt: "2023-12-01T10:00:00.000Z"
    },
    {
      id: "let-2",
      title: "Letter #002: Catatan di Hari yang Tenang",
      content: "Melihatmu tersenyum hari ini membuatku sadar betapa bersyukurnya aku. Hal-hal sederhana seperti secangkir teh di sore hari dan tawamu sudah cukup membuat hariku sempurna.\n\nJangan pernah ragu jika ada hal berat yang kamu pikul, kita pikul berdua ya.",
      authorId: "Syamsu",
      recipientId: "My Love",
      date: "2024-01-20",
      isPrivate: false,
      createdAt: "2024-01-20T14:00:00.000Z"
    }
  ],
  openWhen: [
    {
      id: "ow-1",
      categoryKey: "sad",
      title: "Open when you're sad",
      description: "Untuk saat-saat dunia terasa terlalu berat dan kamu butuh pelukan.",
      content: "Tarik napas dalam-dalam sayang... Tak apa jika hari ini tidak berjalan sesuai rencana. Kamu sudah berjuang sebaik mungkin. Ingatlah bahwa sedih ini hanya sementara, tapi cintaku padamu selamanya. Istirahatlah sejenak, aku selalu di sini.",
      icon: "Frown",
      authorId: "Syamsu",
      createdAt: "2023-11-15T10:00:00.000Z"
    },
    {
      id: "ow-2",
      categoryKey: "miss-me",
      title: "Open when you miss me",
      description: "Saat jarak terasa membentang dan kamu ingin merasakan kehadiranku.",
      content: "Aku juga sangat merindukanmu. Pejamkan matamu dan bayangkan genggaman tanganku. Jarak hanya angka di peta, tapi hati kita saling bertaut erat. Sebentar lagi kita akan bertemu lagi ♡",
      icon: "Heart",
      authorId: "Syamsu",
      createdAt: "2023-11-15T10:00:00.000Z"
    },
    {
      id: "ow-3",
      categoryKey: "angry",
      title: "Open when you're angry",
      description: "Saat emosi meluap atau ada hal yang mengganjal di antara kita.",
      content: "Aku minta maaf jika ada perbuatanku atau kata-kataku yang menyakitimu. Kita bukan saling melawan, kita adalah satu tim. Luapkan jika perlu, lalu mari kita bicara baik-baik ya sayang.",
      icon: "Flame",
      authorId: "Syamsu",
      createdAt: "2023-11-15T10:00:00.000Z"
    },
    {
      id: "ow-4",
      categoryKey: "cant-sleep",
      title: "Open when you can't sleep",
      description: "Untuk malam-malam sunyi saat kepalamu penuh dengan pikiran.",
      content: "Letakkan ponselmu, selimuti dirimu dengan hangat. Bayangkan suara ombak di pantai yang pernah kita bicarakan. Semoga tidurmu nyenyak dan mimpimu indah malam ini.",
      icon: "Moon",
      authorId: "Syamsu",
      createdAt: "2023-11-15T10:00:00.000Z"
    },
    {
      id: "ow-5",
      categoryKey: "need-hug",
      title: "Open when you need a hug",
      description: "Sebuah pelukan hangat kapanpun kamu membutuhkannya.",
      content: "*Sending the tightest, warmest virtual hug right now!* Rasakan detak jantung ini yang berbisik: semuanya akan baik-baik saja.",
      icon: "Smile",
      authorId: "Syamsu",
      createdAt: "2023-11-15T10:00:00.000Z"
    },
    {
      id: "ow-6",
      categoryKey: "anniversary",
      title: "Open on our anniversary",
      description: "Catatan khusus untuk merayakan perjalanan cinta kita.",
      content: "Happy Anniversary, my favorite person in the whole universe! Setiap detik sejak 12 November adalah anugerah terindah dalam hidupku. Terima kasih telah mencintaiku apa adanya.",
      icon: "Sparkles",
      authorId: "Syamsu",
      createdAt: "2023-11-15T10:00:00.000Z"
    }
  ],
  ourFirsts: [
    {
      id: "fst-1",
      title: "First Chat",
      date: "2023-10-01",
      description: "Pesan pertama yang canggung tapi menjadi awal dari lembaran cerita kita.",
      icon: "MessageCircle",
      photoUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-10-01T12:00:00.000Z"
    },
    {
      id: "fst-2",
      title: "First Call",
      date: "2023-10-08",
      description: "Panggilan telepon pertama sampai lupa waktu dan tertidur bersama.",
      icon: "PhoneCall",
      photoUrl: "",
      createdAt: "2023-10-08T22:00:00.000Z"
    },
    {
      id: "fst-3",
      title: "First Meet",
      date: "2023-10-20",
      description: "Pertemuan tatap muka pertama, jantung berdebar kencang saat melihatmu melangkah masuk.",
      icon: "Users",
      photoUrl: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-10-20T15:00:00.000Z"
    },
    {
      id: "fst-4",
      title: "First Photo",
      date: "2023-10-20",
      description: "Selfie berdua pertama, sedikit canggung tapi senyuman kita jujur.",
      icon: "Camera",
      photoUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-10-20T17:00:00.000Z"
    },
    {
      id: "fst-5",
      title: "First Date",
      date: "2023-11-01",
      description: "Kencan resmi pertama, makan malam sederhana yang tak terlupakan.",
      icon: "Coffee",
      photoUrl: "",
      createdAt: "2023-11-01T19:00:00.000Z"
    },
    {
      id: "fst-6",
      title: "First Gift",
      date: "2023-11-05",
      description: "Kado kecil yang penuh makna dan kenangan manis.",
      icon: "Gift",
      photoUrl: "",
      createdAt: "2023-11-05T14:00:00.000Z"
    },
    {
      id: "fst-7",
      title: "First 'I Love You'",
      date: "2023-11-10",
      description: "Kata-kata yang terucap tulus dengan tatapan mata yang mendalam.",
      icon: "HeartHandshake",
      photoUrl: "",
      createdAt: "2023-11-10T21:00:00.000Z"
    },
    {
      id: "fst-8",
      title: "Official Date",
      date: "2023-11-12",
      description: "Hari kita resmi memulai perjalanan dua hati menjadi satu cerita.",
      icon: "Award",
      photoUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80",
      createdAt: "2023-11-12T20:00:00.000Z"
    }
  ],
  privateNotes: [
    {
      id: "nt-1",
      title: "Hal Kecil yang Membuatku Jatuh Hati",
      category: "things-i-like",
      content: "1. Caramu tertawa lepas saat mendengar lelucon konyolku.\n2. Cara matamu berbinar saat menceritakan hal yang kamu sukai.\n3. Kebiasaanmu merapikan rambut ke belakang telinga.\n4. Kebaikan hatimu pada orang lain.",
      date: "2024-01-05",
      createdAt: "2024-01-05T11:00:00.000Z"
    },
    {
      id: "nt-2",
      title: "Daftar Tempat Impian Kita",
      category: "future-plans",
      content: "- Menatap sunrise di Gunung Bromo berdua\n- Liburan santai di pinggir danau Swiss\n- Menyusuri gang-gang kecil di Kyoto saat musim semi\n- Membangun rumah kecil yang hangat dengan taman bunga",
      date: "2024-02-01",
      createdAt: "2024-02-01T15:30:00.000Z"
    }
  ]
};
