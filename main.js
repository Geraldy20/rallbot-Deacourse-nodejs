require("dotenv").config();
const Rallbot = require("./app/Rallbot");

const token = process.env.TELEGRAM_TOKEN;
const options = { polling: true };
const rallbot = new Rallbot(token, options);

const main = () => {
  rallbot.getSticker();
  rallbot.getGreeting();
  rallbot.getQuote();
  // rallbot.getWelcome();
  rallbot.getFollow();
  rallbot.getNews();
  rallbot.getQuake();
  rallbot.getHelp();
};

main();
