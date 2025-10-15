const TelegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands");
const { invalidCommandMessage, helpTextMessage } = require("../libs/constant");
class Rallbot extends TelegramBot {
  constructor(token, options) {
    super(token, options);
    this.on("message", async (data) => {
      const isInCommand = Object.values(commands).some((keywords) =>
        keywords.test(data.text)
      );
      if (!isInCommand) {
        console.log(
          `pesan dari ${data.from.first_name} ${data.from.last_name} => ${data.text}`
        );
        this.sendMessage(data.from.id, invalidCommandMessage, {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Panduan Pengguna",
                  callback_data: "go_to_help",
                },
              ],
            ],
          },
        });
      }
    });
    this.on("callback_query", (callback) => {
      const callbackName = callback.data;
      if (callbackName == "go_to_help") {
        this.sendMessage(callback.from.id, helpTextMessage);
      }
    });
  }

  // mengirim kembali sticker user dengan sticker asal
  getSticker() {
    this.on("sticker", (data) => {
      console.log(
        `getSticker Executed By ${data.from.first_name} ${data.from.last_name}`
      );
      this.sendMessage(data.from.id, data.sticker.emoji);
    });
  }
  //
  getGreeting() {
    this.onText(commands.greeting, async (data) => {
      const thisProfile = await this.getMe();
      console.log(
        `getGreeting Executed By ${data.from.first_name} ${data.from.last_name}`
      );
      this.sendMessage(
        data.from.id,
        `hai ${data.from.first_name} ${data.from.last_name}, selamat datang\nnama saya ${thisProfile.first_name} senang bertemu dengan anda..`
      );
    });
  }
  // saat user ketik !quote bot mengirim quote dari api
  getQuote() {
    this.onText(commands.quote, async (data) => {
      const quoteEndpoint = "https://api.kanye.rest/";

      try {
        console.log(
          `getQuote Executed By ${data.from.first_name} ${data.from.last_name}`
        );
        const apiCall = await fetch(quoteEndpoint);
        const { quote } = await apiCall.json();
        this.sendMessage(data.from.id, quote);
      } catch (error) {
        console.log(
          `getQuote Error Executed By ${data.from.first_name} ${data.from.last_name}`
        );
        console.error(error);
        this.sendMessage(data.from.id, "maaf silahkan dicoba lagi");
      }
    });
  }
  getFollow() {
    this.onText(commands.follow, (data, after) => {
      console.log(
        `getFollow Executed By ${data.from.first_name} ${data.from.last_name}`
      );
      this.sendMessage(data.from.id, `kata-katamu:${after[1]}`);
    });
  }
  getNews() {
    this.onText(commands.news, async (data) => {
      const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia";
      this.sendMessage(data.from.id, `mohon tunggu sebentar...`);
      try {
        console.log(
          `getNews Executed By ${data.from.first_name} ${data.from.last_name}`
        );
        const apiCall = await fetch(newsEndpoint);
        const response = await apiCall.json();
        const maxNews = 2;
        for (let i = 0; i < maxNews; i++) {
          const news = response.posts[i];
          const { title, image, headline } = news;
          this.sendPhoto(data.from.id, image, {
            caption: `Judul: ${title} \n\nHeadline: ${headline}`,
          });
        }
      } catch (error) {
        console.log(
          `getNews Error Executed By ${data.from.first_name} ${data.from.last_name}`
        );
        console.error(error);
      }
    });
  }
  getQuake() {
    const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json";

    try {
      this.onText(commands.quake, async (data) => {
        console.log(
          `getQuake Executed By ${data.from.first_name} ${data.from.last_name}`
        );
        const apiCall = await fetch(quakeEndpoint);
        const response = await apiCall.json();
        const { gempa } = response.Infogempa;
        const { Tanggal, Jam, Magnitude, Kedalaman, Wilayah, Shakemap } = gempa;

        const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/" + Shakemap;

        this.sendPhoto(data.from.id, imgSourceUrl, {
          caption: `Info gempa terbaru ${Tanggal} ${Jam}\n\nWilayah: ${Wilayah}\nBesaran: ${Magnitude}\nSRKedalaman: ${Kedalaman}`,
        });
      });
    } catch (error) {
      console.log(
        `getQuake Error Executed By ${data.from.first_name} ${data.from.last_name}`
      );
      console.error(error);
    }
  }
  getHelp() {
    this.onText(commands.help, async (data) => {
      this.sendMessage(data.from.id, helpTextMessage);
    });
  }
}

module.exports = Rallbot;
