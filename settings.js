const fs = require("fs");
const chalk = require("chalk")

const tokenFile = require("path").join(__dirname, "bot.token")
const localToken = fs.existsSync(tokenFile) ? fs.readFileSync(tokenFile, "utf8").trim() : ""
global.BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || localToken || "YOUR_TELEGRAM_BOT_TOKEN"
global.BOT_NAME = "NO&NO" //your bot name
global.OWNER_NAME = "https://t.me/i_r_yz" //your name with sign @
global.OWNER = ["https://t.me/i_r_yz"] // Make sure the username is correct so that the special owner features can be used.
global.DEVELOPER = ["8286045839"] //developer telegram id to operate addprem delprem and listprem
global.ppp = 'https://files.catbox.moe/mfb2q6.gif' //your bot pp
global.pp = 'https://files.catbox.moe/mfb2q6.gif'

//approval
global.GROUP_ID = -1005720302754; // Replace with your group ID
global.CHANNEL_ID =  -1003702191611; // Replace with your channel ID
global.GROUP_LINK = "https://t.me/+Hr_rDywJSq5mMjRk"; // Replace with your group link
global.CHANNEL_INVITE_LINK = "https://t.me/+BrI9cd2HrfcwNmI0"; // Replace with your private channel invite link
global.WHATSAPP_LINK = "https://whatsapp.com/channel/0029VbBvRjeHrDZmSEd8sV12"; // Replace with your group link
global.YOUTUBE_LINK = "http://www.youtube.com/@NO_AND_NO-0"; // Replace with your youtube link
//global.INSTAGRAM_LINK = ""; // Replace with your ig link

global.owner = ['201149712084'] //owner whatsapp

const {
   english
} = require("./lib");
global.language = english
global.lang = language

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright(`Update ${__filename}`))
  delete require.cache[file]
  require(file)
})
