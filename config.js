/* config.template.js - FILE TEMPLATE
   App Electron sẽ replace 
*/
const WEDDING_CONFIG = {
  groomName: "Lê Lương",
  brideName: "Ngọc Mai",

  weddingDate: "2026-01-03 13:00",
  location: "Nhà gái: Thôn Văn Khê- Xã Kiều Phú-TP Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/fcUPZmEWQYSWNWQA6",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m24!1m12!1m3!1d1847.9540085846781!2d105.61793800838454!3d20.973762398540867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m9!3e0!4m3!3m2!1d21.017215!2d105.78400599999999!4m3!3m2!1d20.973813999999997!2d105.61813199999999!5e1!3m2!1svi!2s!4v1766735448486!5m2!1svi!2s",

  heroImage: "assets/hero.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/5pyOt-9VVXQ",

  gallery: [
    { src: "assets/g1.jpg" },
    { src: "assets/g2.jpg" },
    { src: "assets/g3.jpg" },
    { src: "assets/g4.jpg" },
    { src: "assets/g5.jpg" },
    { src: "assets/g6.jpg" },
    { src: "assets/g7.jpg" },
    { src: "assets/g8.jpg" },
    { src: "assets/g9.jpg" },
    { src: "assets/g10.jpg" }
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Lê Lương",
      parents: "Bố: <br>Mẹ: Đỗ Thị Bảy",
      address: "Xóm 7 Thôn Thạch thán 3- Quốc Oai- Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Ngọc Mai",
      parents: "Bố: Nguyễn Quang Toán<br>Mẹ: Vương Thị Phương",
      address: "Xóm 4- Thôn Văn Khê - Xã Kiều Phú- Tp Hà Nội"
    }
  },

  qr: [
    {
      src: "assets/QR01.jpg",
      title: "LE VAN LUONG",
      info: "Xin trân thành cảm ơn",
    },
    {
      src: "assets/QR02.jpg",
      title: "NGUYEN NGOC MAI",
      info: "Xin trân thành cảm ơn"
    }
  ]
};
