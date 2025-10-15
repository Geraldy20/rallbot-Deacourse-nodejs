const helpTextMessage = `
  selamat datang! Silahkan gunakan perintah yang tersedia berikut ini:
  
  ........
  
  !help   -> untuk memunculkan menu panduan penggunaan
  !quote  -> generate kutipan secara acak
  !news   -> generate berita terkini dari media
  !quake  -> genrate berita gempa saat ini dari BMKG
  !follow [text] -> bot akan mengikuti text yang kamu inputkan
  !halo   -> untuk menyapa bot
  
  ........
  `;

const invalidCommandMessage =
  "mohon maaf command tidak tersedia 🙏";

module.exports = { helpTextMessage, invalidCommandMessage };
