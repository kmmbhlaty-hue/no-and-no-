const memberCache = new Map();
require("./settings");

const {
    Telegraf,
    Context,
    Markup
} = require('telegraf');
const {
    simple
} = require("./lib/myfunc");
const fs = require('fs');
const os = require('os');
const speed = require('performance-now');
const axios = require('axios');
const chalk = require("chalk");
const o = fs.readFileSync(`./69/o.jpg`);
const { exec } = require('child_process');
const cooldowns = new Map();
const adminfile = 'lib/premium.json';
const adminIDs = JSON.parse(fs.readFileSync(adminfile, 'utf8'));

if (BOT_TOKEN == 'YOUR_TELEGRAM_BOT_TOKEN') {
    return console.log("No token detected");
}
const { Client } = require('ssh2');
global.api = (name, path = '/', query = {}, apikeyqueryname) => (name in global.APIs ? global.APIs[name] : name) + path + (query || apikeyqueryname ? '?' + new URLSearchParams(Object.entries({
    ...query,
    ...(apikeyqueryname ? {
        [apikeyqueryname]: global.APIKeys[name in global.APIs ? global.APIs[name] : name]
    } : {})
})) : '');

function escapeMarkdownV2(text) {
    return text.replace(/([_*[\]()~`>#+\-=|{}.!])/g, '\\$1');
}

// File to store all user IDs
const usersFile = 'users.json';
if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify([]));
}
async function saveUser(userId) {
    let users = [];
    if (fs.existsSync(usersFile)) {
        try {
            const data = fs.readFileSync(usersFile, 'utf8');
            users = JSON.parse(data);
        } catch (error) {
            console.error('Error reading users file:', error);
            users = [];
        }
    }

    if (!users.includes(userId)) {
        users.push(userId);
        try {
            fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
            console.log(`User ID ${userId} added to the users list.`);
        } catch (error) {
            console.error('Error writing to users file:', error);
        }
    }
}

let allUsers = JSON.parse(fs.readFileSync(usersFile));
const premium_file = 'lib/premium.json';
const reseller_file = 'lib/reseller.json';
let premiumUsers = [];
let resellerUsers = [];
try {
    premiumUsers = JSON.parse(fs.readFileSync(premium_file));
} catch (error) {
    console.error('Error reading premiumUsers file:', error);
}
try {
    resellerUsers = JSON.parse(fs.readFileSync(reseller_file));
} catch (error) {
    console.error('Error reading resellerUsers file:', error);
}

const resellerIDs = JSON.parse(fs.readFileSync(reseller_file, 'utf8'));

const bot = new Telegraf(BOT_TOKEN);

async function checkMembership(userId) {
    try {
        const isInGroup = await bot.telegram.getChatMember(GROUP_ID, userId);
        const isInChannel = await bot.telegram.getChatMember(CHANNEL_ID, userId);
        return isInGroup.status !== 'left' && isInChannel.status !== 'left';
    } catch (err) {
        console.error("checkMembership error:", err);
        return false;
    }
}

async function verifyUser(ctx, next) {
    const userId = ctx.from.id;

    let isMember = memberCache.get(userId);

    if (isMember !== true) {
        isMember = await checkMembership(userId);

        if (isMember === false) {
            memberCache.set(userId, false);
            setTimeout(() => memberCache.delete(userId), 3000);
        }
    }

    if (!isMember) {
        return ctx.replyWithPhoto(global.pp, {
            caption: "❌ *Access Denied!*\n\nYou must join, subscribe and follow all the *given links* to use this bot.",
            parse_mode: "Markdown",
            reply_markup: {
                inline_keyboard: [
                    [{ text: "📲 WhatsApp", url: WHATSAPP_LINK }],
                    [{ text: "▶️ YouTube", url: YOUTUBE_LINK }],
                    [{ text: "🔹 Telegram Group", url: GROUP_LINK }],
                    [{ text: "🔵 Telegram Channel", url: CHANNEL_INVITE_LINK }],
                    [{ text: "🔄 Check Again", callback_data: "check_membership" }]
                ]
            }
        });
    }

    return next();
}

async function startXeony() {
    bot.on('callback_query', async (XeonBotInc) => {
        try {
            const userId = XeonBotInc.callbackQuery.from.id;
            const action = XeonBotInc.callbackQuery.data.split(' ');

            if (XeonBotInc.callbackQuery.data === "check_membership") {
                memberCache.delete(userId);
                const isMember = await checkMembership(userId);

                await XeonBotInc.answerCbQuery(
                    isMember
                        ? "✅ Verified! You can now use the bot."
                        : "❌ You haven't completed the tasks yet!",
                    { show_alert: true }
                );
                return;
            }

            await XeonBotInc.answerCbQuery().catch(() => {});

            if (action.length > 1 && Number(action[1]) !== userId) {
                await XeonBotInc.answerCbQuery(
                    '❌ This button is not for you!',
                    { show_alert: true }
                );
                return;
            }

            const user = simple.getUserName(XeonBotInc.callbackQuery.from);
            const pushname = user.full_name;

            const reply = async (text) => {
                for (let x of simple.range(0, text.length, 4096)) {
                    await XeonBotInc.replyWithMarkdown(
                        text.substr(x, 4096),
                        { disable_web_page_preview: true }
                    );
                }
            };

            switch (action[0]) {
                case 'some_action':
                    await reply(`✅ Action executed for ${pushname}`);
                    break;

                default:
                    await reply("❌ Unknown action.");
                    break;
            }

        } catch (err) {
            console.error("callback_query error:", err);
        }
    });
}

const ownerId = global.DEVELOPER[0];

bot.command("start", verifyUser, async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;

    let user = simple.getUserName(XeonBotInc.message.from);

    try {
        const profilePhotos = await bot.telegram.getUserProfilePhotos(ownerId);

        if (profilePhotos.photos.length > 0) {
            const ownerPhoto = profilePhotos.photos[0][profilePhotos.photos[0].length - 1].file_id;

            await XeonBotInc.replyWithPhoto(ownerPhoto, {
                caption: lang.first_chat(BOT_NAME, user.full_name),
                parse_mode: "Markdown",
                disable_web_page_preview: true,
                reply_markup: {
                    inline_keyboard: [
                        [{ text: 'OWNER', url: "https://t.me/B_o_d_a1FR" }, { text: 'CHANNEL', url: "https://t.me/b_o_d_a1FS" }, { text: 'GROUP', url: "https://t.me/b_o_da12" }]
                    ]
                }
            });
        } else {
            await XeonBotInc.reply(lang.first_chat(BOT_NAME, user.full_name), {
                parse_mode: "Markdown",
                disable_web_page_preview: true,
                reply_markup: {
                    inline_keyboard: [
                        [{ text: 'OWNER', url: "https://t.me/B_o_d_a1FR" }, { text: 'CHANNEL', url: "https://t.me/b_o_d_a1FS" }, { text: 'GROUP', url: "https://t.me/b_o_da12" }]
                    ]
                }
            });
        }
    } catch (err) {
        console.error("Error fetching owner's profile photo:", err);
        await XeonBotInc.reply(lang.first_chat(BOT_NAME, user.full_name), {
            parse_mode: "Markdown",
            disable_web_page_preview: true,
            reply_markup: {
                inline_keyboard: [
                    [{ text: 'OWNER', url: "https://t.me/B_o_d_a1FR" }, { text: 'GROUP', url: "https://t.me/b_o_da12" }]
                ]
            }
        });
    }
});

bot.command("listprem", verifyUser, async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;
    let resellerIDs = [];

    try {
        resellerIDs = JSON.parse(fs.readFileSync(reseller_file, 'utf8'));
    } catch (err) {
        console.error('Error reading reseller.json:', err);
        return XeonBotInc.reply('Failed to load reseller data.');
    }

    if (!Array.isArray(resellerIDs) || !resellerIDs.includes(XeonBotInc.message.from.id.toString())) {
        return XeonBotInc.reply(
            `🚫 *Only resellers can use this command.*`,
            { parse_mode: "Markdown" }
        );
    }

    try {
        const adminList = premiumUsers.length > 0 ? premiumUsers.join('\n') : "No premium user found.";
        await XeonBotInc.reply(`🌹 Premium List:\n${adminList}`);
    } catch (error) {
        console.error("Error listing premium users:", error);
        XeonBotInc.reply("Error listing premium users.");
    }
});

bot.command("listresell", verifyUser, async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;

    const isOwner = global.DEVELOPER.includes(XeonBotInc.message.from.id.toString());
    if (!isOwner) {
        return XeonBotInc.reply(`You are not authorized to use this command.\n`);
    }

    try {
        if (resellerUsers.length === 0) {
            return XeonBotInc.reply("No reseller found.");
        }

        let adminList = "🌹 Reseller List:\n";

        for (const userId of resellerUsers) {
            try {
                const userInfo = await XeonBotInc.telegram.getChat(userId);
                const username = userInfo.username ? `@${userInfo.username}` : "No username";
                adminList += `${userId} - ${username}\n`;
            } catch (err) {
                adminList += `${userId} - No username\n`;
            }
        }

        await XeonBotInc.reply(adminList);
    } catch (error) {
        console.error("Error listing resellers:", error);
        XeonBotInc.reply("Error listing resellers.");
    }
});

bot.command('addprem', async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;

    let resellerIDs = [];

    try {
        resellerIDs = JSON.parse(fs.readFileSync(reseller_file, 'utf8'));
    } catch (err) {
        console.error('Error reading reseller.json:', err);
        return XeonBotInc.reply('Failed to load reseller data.');
    }

    if (!Array.isArray(resellerIDs) || !resellerIDs.includes(XeonBotInc.message.from.id.toString())) {
        return XeonBotInc.reply(
            `🚫 *Only resellers can use this command.*`,
            { parse_mode: "Markdown" }
        );
    }

    const text = XeonBotInc.message.text.split(' ');
    if (text.length < 2) {
        return XeonBotInc.reply("Please provide the user ID to add as premium user.\nUsage: `/addprem <user_id>`", { parse_mode: "Markdown" });
    }
    const newAdmin = text[1];
    if (premiumUsers.includes(newAdmin)) {
        return XeonBotInc.reply("This user is already a premium user.");
    }
    try {
        premiumUsers.push(newAdmin);
        fs.writeFileSync(premium_file, JSON.stringify(premiumUsers, null, 2));
        XeonBotInc.reply(`✅ User ${newAdmin} added as admin.`);
    } catch (error) {
        console.error('Error adding user as premium:', error);
        XeonBotInc.reply('Error adding user as premium.');
    }
});

bot.command('addresell', async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;
    const isOwner = global.DEVELOPER.includes(XeonBotInc.message.from.id.toString());
    if (!isOwner) {
        return XeonBotInc.reply(`You are not authorized to use this command.\n`);
    }
    const text = XeonBotInc.message.text.split(' ');
    if (text.length < 2) {
        return XeonBotInc.reply("Please provide the user ID to add as reseller.\nUsage: `/addresell <user_id>`", { parse_mode: "Markdown" });
    }
    const newAdmin = text[1];
    if (resellerUsers.includes(newAdmin)) {
        return XeonBotInc.reply("This user is already a reseller.");
    }
    try {
        resellerUsers.push(newAdmin);
        fs.writeFileSync(reseller_file, JSON.stringify(resellerUsers, null, 2));
        XeonBotInc.reply(`✅ User ${newAdmin} added as reseller.`);
    } catch (error) {
        console.error('Error adding user as reseller:', error);
        XeonBotInc.reply('Error adding user as reseller.');
    }
});

bot.command('delprem', async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;
    let resellerIDs = [];

    try {
        resellerIDs = JSON.parse(fs.readFileSync(reseller_file, 'utf8'));
    } catch (err) {
        console.error('Error reading reseller.json:', err);
        return XeonBotInc.reply('Failed to load reseller data.');
    }

    if (!Array.isArray(resellerIDs) || !resellerIDs.includes(XeonBotInc.message.from.id.toString())) {
        return XeonBotInc.reply(
            `🚫 *Only resellers can use this command.*`,
            { parse_mode: "Markdown" }
        );
    }

    const text = XeonBotInc.message.text.split(' ');
    if (text.length < 2) {
        return XeonBotInc.reply("Please provide the user ID to remove as premium user.\nUsage: `/delprem <user_id>`", { parse_mode: "Markdown" });
    }
    const adminToRemove = text[1];
    if (!premiumUsers.includes(adminToRemove)) {
        return XeonBotInc.reply("This user is not a premium user.");
    }
    try {
        premiumUsers = premiumUsers.filter((id) => id !== adminToRemove);
        fs.writeFileSync(premium_file, JSON.stringify(premiumUsers, null, 2));
        XeonBotInc.reply(`✅ User ${adminToRemove} removed from admins.`);
    } catch (error) {
        console.error('Error removing premium user:', error);
        XeonBotInc.reply('Error removing premium user.');
    }
});

bot.command('delresell', async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;
    const isOwner = global.DEVELOPER.includes(XeonBotInc.message.from.id.toString());
    if (!isOwner) {
        return XeonBotInc.reply(`You are not authorized to use this command.\n`);
    }
    const text = XeonBotInc.message.text.split(' ');
    if (text.length < 2) {
        return XeonBotInc.reply("Please provide the user ID to remove as reseller.\nUsage: `/delresell <user_id>`", { parse_mode: "Markdown" });
    }
    const adminToRemove = text[1];
    if (!resellerUsers.includes(adminToRemove)) {
        return XeonBotInc.reply("This user is not a reseller.");
    }
    try {
        resellerUsers = resellerUsers.filter((id) => id !== adminToRemove);
        fs.writeFileSync(reseller_file, JSON.stringify(resellerUsers, null, 2));
        XeonBotInc.reply(`✅ User ${adminToRemove} removed from reseller.`);
    } catch (error) {
        console.error('Error removing reseller:', error);
        XeonBotInc.reply('Error removing reseller.');
    }
});

bot.command('broadcast', async (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;
    const isOwner = global.DEVELOPER.includes(XeonBotInc.message.from.id.toString());
    if (!isOwner) {
        return XeonBotInc.reply(`You are not authorized to use this command.\n`);
    }

    const cmdParts = XeonBotInc.message.text.split(' ');
    if (cmdParts.length < 2) {
        return XeonBotInc.reply("Please provide a message to broadcast.\nUsage: `/broadcast <message>`", { parse_mode: 'Markdown' });
    }

    const broadcastMessage = cmdParts.slice(1).join(' ');
    const allRecipients = Array.from(new Set([...allUsers, ...premiumUsers]));

    let successCount = 0;

    for (const userId of allRecipients) {
        try {
            const chat = await XeonBotInc.telegram.getChat(userId);
            if (chat) {
                await XeonBotInc.telegram.sendMessage(userId, broadcastMessage, { parse_mode: 'Markdown' });
                successCount++;
            }
        } catch (err) {}
    }

    XeonBotInc.reply(`Broadcast completed.\n✅ Success: ${successCount}\n`);
});

bot.command('checkid', (XeonBotInc) => {
    if (XeonBotInc.chat.type !== "private") return;
    const sender = XeonBotInc.from.username || "User";
    const text12 = `Hi @${sender} 👋
  
Here is your Telegram ID: \`${XeonBotInc.from.id}\`

*Hold on it to copy the ID.*`;

    XeonBotInc.reply(text12, { parse_mode: 'Markdown' });
});

bot.on('message', verifyUser, async (XeonBotInc) => {
    const messageText = XeonBotInc.message.text;
    if (!messageText || (!messageText.startsWith('.') && !messageText.startsWith('/'))) return;
    if (XeonBotInc.chat.type !== 'private') return;

    const userId = XeonBotInc.from.id;
    require("./XeonTele9")(XeonBotInc, bot);
    await saveUser(userId);
});

bot.launch({
    dropPendingUpdates: true
});

bot.telegram.getMe().then((getme) => {
    console.table({
        "Bot Name": getme.first_name,
        "Username": "@" + getme.username,
        "ID": getme.id,
        "Link": `https://t.me/${getme.username}`,
        "Author": "abdullah"
    });
});
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

//===================================\\
const { promisify } = require('util');
const readdir = promisify(fs.readdir);

async function deleteFolderRecursive(targetPath) {
    fs.rm(targetPath, { recursive: true, force: true }, (err) => {
        if (err) console.error(`Error deleting ${targetPath}:`, err);
        else console.log(`Deleted folder: ${targetPath}`);
    });
}

require('./config');
const {
    default: makeWASocket,
    generateWAMessageFromContent,
    generateWAMessage,
    areJidsSameUser,
    DisconnectReason,
    jidDecode,
    Browsers,
    proto,
    getContentType,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const pino = require('pino');
const { Boom } = require('@hapi/boom');
const readline = require("readline");
const _ = require('lodash');
const FileType = require('file-type');
const path = require('path');
const yargs = require('yargs/yargs');
const PhoneNumber = require('awesome-phonenumber');
const simple2 = require('./lib2/oke.js');
const { writeExif, imageToWebp, videoToWebp, writeExifImg, writeExifVid } = require('./lib/exif');
const { isUrl, generateMessageTag, getBuffer, getSizeMedia, fetch, sleep, reSize } = require('./lib2/myfunc');

var low;
try {
    low = require('lowdb');
} catch (e) {
    low = require('./lib2/lowdb');
}
const { Low, JSONFile } = low;
const mongoDB = require('./lib2/mongoDB');
global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse());
global.db = new Low(
    /https?:\/\//.test(opts['db'] || '') ?
        new cloudDBAdapter(opts['db']) : /mongodb/.test(opts['db']) ?
            new mongoDB(opts['db']) :
            new JSONFile(`./src/database.json`)
);

const { dataBase } = require('./src/database');
const storeDB = dataBase(global.baileysDB);

global.db = JSON.parse(fs.readFileSync("./database/database.json"));
if (global.db)
    global.db.data = {
        users: {},
        settings: {},
        owners: [],
        ...(global.db.data || {}),
    };

const appenTextMessage = async (m, XeonBotInc, text, chatUpdate) => {
    let messages = await generateWAMessage(
        m.key.remoteJid,
        { text },
        { quoted: m.quoted }
    );

    messages.key.fromMe = areJidsSameUser(m.sender, XeonBotInc.user.id);
    messages.key.id = m.key.id;
    messages.pushName = m.pushName;
    if (m.isGroup) messages.participant = m.sender;

    let msg = {
        ...chatUpdate,
        messages: [proto.WebMessageInfo.fromObject(messages)],
        type: "append",
    };

    XeonBotInc.ev.emit("messages.upsert", msg);
};

const question = (text) => {
    if (!process.stdin.isTTY) {
        return Promise.resolve(process.env.WA_PHONE || "");
    }
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise((resolve) => {
        rl.question(text, (answer) => {
            rl.close();
            resolve(answer);
        });
    });
};

let isReconnecting = false;

async function XeonBotIncStart() {
    const { version, isLatest } = await fetchLatestBaileysVersion();
    const sessionPath = `./session/${global.currentPhone}`;
    const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
    try {
        const storeLoadData = await storeDB.read();

        if (!storeLoadData || Object.keys(storeLoadData).length === 0) {
            global.store = {
                contacts: {},
                presences: {},
                messages: {},
                groupMetadata: {},
                ...(storeLoadData || {}),
            };
            await storeDB.write(global.store);
        } else {
            global.store = storeLoadData;
        }

        store.loadMessage = function (remoteJid, id) {
            const messages = store.messages?.[remoteJid]?.array;
            if (!messages) return null;
            return messages.find(msg => msg?.key?.id === id) || null;
        };

        setInterval(async () => {
            if (global.store) await storeDB.write(global.store);
        }, 2 * 60 * 1000);
    } catch (e) {
        console.log(e);
        process.exit(1);
    }

    const XeonBotInc = simple2({
        auth: state,
        logger: pino({ level: 'silent' }),
        version: version || [2, 3000, 1030817285],
        browser: Browsers.ubuntu('Chrome'),
        printQRInTerminal: false,
    }, store);

    if (!XeonBotInc.authState.creds.registered) {
        let phoneNumber = (process.env.WA_PHONE || global.currentPhone || "").replace(/[^0-9]/g, '');
        if (!phoneNumber && process.stdin.isTTY) {
            const input = await question('Enter your phone number with country code without space and plus sign :\n');
            phoneNumber = input.replace(/[^0-9]/g, '');
        }
        if (phoneNumber && phoneNumber !== "200000000000") {
            setTimeout(async () => {
                try {
                    if (!XeonBotInc.authState.creds.registered) {
                        let code = await XeonBotInc.requestPairingCode(phoneNumber);
                        code = code?.match(/.{1,4}/g)?.join("-") || code;
                        console.log(`Code (${phoneNumber}) :`, code);
                    }
                } catch (err) {
                    console.error("⚠️ Pairing code error:", err.message);
                }
            }, 5000);
        } else {
            console.log("⚠️ Set a valid WA_PHONE in Railway Variables (without + or spaces).");
        }
    }

    XeonBotInc.ev.removeAllListeners('messages.upsert');
    XeonBotInc.ev.on('messages.upsert', async chatUpdate => {
        try {
            mek = chatUpdate.messages[0];
            if (!mek.message) return;

            mek.message = (Object.keys(mek.message)[0] === 'ephemeralMessage')
                ? mek.message.ephemeralMessage.message
                : mek.message;

            m = smsg(XeonBotInc, mek, store);
            require("./XeonBug21.js")(XeonBotInc, m, chatUpdate, store);
        } catch (err) {
            console.log(err);
        }
    });

    XeonBotInc.sendFromOwner = async (jid, text, quoted, options = {}) => {
        for (const a of jid) {
            await XeonBotInc.sendMessage(a + '@s.whatsapp.net', { text, ...options }, { quoted });
        }
    };

    XeonBotInc.sendImageAsSticker = async (jid, targetPath, quoted, options = {}) => {
        let buff = Buffer.isBuffer(targetPath) ? targetPath : /^data:.*?\/.*?;base64,/i.test(targetPath) ? Buffer.from(targetPath.split`,`[1], 'base64') : /^https?:\/\//.test(targetPath) ? await (await getBuffer(targetPath)) : fs.existsSync(targetPath) ? fs.readFileSync(targetPath) : Buffer.alloc(0);
        let buffer;
        if (options && (options.packname || options.author)) {
            buffer = await writeExifImg(buff, options);
        } else {
            buffer = await imageToWebp(buff);
        }
        await XeonBotInc.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
            .then(response => {
                fs.unlinkSync(buffer);
                return response;
            });
    };

    XeonBotInc.decodeJid = (jid) => {
        if (!jid) return jid;
        if (/:\d+@/gi.test(jid)) {
            let decode = jidDecode(jid) || {};
            return decode.user && decode.server && decode.user + '@' + decode.server || jid;
        } else return jid;
    };

    XeonBotInc.getName = (jid, withoutContact = false) => {
        id = XeonBotInc.decodeJid(jid);
        withoutContact = XeonBotInc.withoutContact || withoutContact;
        let v;
        if (id.endsWith("@g.us")) return new Promise(async (resolve) => {
            v = store.contacts[id] || {};
            if (!(v.name || v.subject)) v = XeonBotInc.groupMetadata(id) || {};
            resolve(v.name || v.subject || PhoneNumber('+' + id.replace('@s.whatsapp.net', '')).getNumber('international'));
        });
        else v = id === '0@s.whatsapp.net' ? {
            id,
            name: 'WhatsApp'
        } : id === XeonBotInc.decodeJid(XeonBotInc.user.id) ?
            XeonBotInc.user :
            (store.contacts[id] || {});
        return (withoutContact ? '' : v.name) || v.subject || v.verifiedName || PhoneNumber('+' + jid.replace('@s.whatsapp.net', '')).getNumber('international');
    };

    XeonBotInc.public = true;
    XeonBotInc.serializeM = (m) => smsg(XeonBotInc, m, store);

    // مستمع واحد مدمج لتحديثات الاتصال
    XeonBotInc.ev.removeAllListeners('connection.update');
    XeonBotInc.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            const reason = lastDisconnect?.error?.output?.statusCode || new Boom(lastDisconnect?.error)?.output?.statusCode;
            console.log('❌ Connection closed:', reason);

            if (isReconnecting) return;
            isReconnecting = true;

            setTimeout(async () => {
                try {
                    switch (reason) {
                        case DisconnectReason.badSession:
                            console.error('Bad session file. Deleting session and reconnecting...');
                            fs.rmSync('./session', { recursive: true, force: true });
                            await XeonBotIncStart();
                            break;
                        case DisconnectReason.loggedOut:
                            console.error('Logged out. Delete session and re-run the script.');
                            fs.rmSync('./session', { recursive: true, force: true });
                            break;
                        case DisconnectReason.restartRequired:
                        case DisconnectReason.connectionClosed:
                        case DisconnectReason.connectionLost:
                        case DisconnectReason.timedOut:
                        default:
                            console.log('🔄 Reconnecting...');
                            await XeonBotIncStart();
                            break;
                    }
                } finally {
                    isReconnecting = false;
                }
            }, 3000);
        } else if (connection === 'open') {
            isReconnecting = false;
            console.log(chalk.blue.bold(`Connected to ${XeonBotInc.user.id.split(":")[0]}`));
            await sleep(1999);
            fs.readdir('./lib2/pairing/', { withFileTypes: true }, async (err, dirents) => {
                if (err) return console.error(err);

                for (let i = 0; i < dirents.length; i++) {
                    const dirent = dirents[i];
                    const dirPath = `./lib2/pairing/${dirent.name}`;

                    if (dirent.isDirectory()) {
                        try {
                            const files = await readdir(dirPath);
                            if (files.length === 0) {
                                await sleep(60000);
                                await deleteFolderRecursive(dirPath);
                            } else {
                                console.log(dirent.name);
                                const startpairing = require('./rentbot.js');
                                await startpairing(dirent.name);
                                await sleep(200);
                            }
                        } catch (err) {
                            console.error(`Error processing directory ${dirent.name}:`, err);
                        }
                    }
                }
            });
        }
    });

    XeonBotInc.ev.on('creds.update', saveCreds);

    async function getMessage(key) {
        if (store) {
            const msg = await store.loadMessage(key.remoteJid, key.id);
            return msg;
        }
        return {
            conversation: "Xeon Bug Bot"
        };
    }

    XeonBotInc.ev.on('messages.update', async (chatUpdate) => {
        for (const { key, update } of chatUpdate) {
            if (update.pollUpdates && key.fromMe) {
                const pollCreation = await getMessage(key);
                if (pollCreation) {
                    let pollUpdate = await getAggregateVotesInPollMessage({
                        message: pollCreation?.message,
                        pollUpdates: update.pollUpdates,
                    });
                    let toCmd = pollUpdate.filter(v => v.voters.length !== 0)[0]?.name;
                    console.log(toCmd);
                    await appenTextMessage(m, XeonBotInc, toCmd, pollCreation);
                    await XeonBotInc.sendMessage(m.cht, { delete: key });
                } else return false;
                return;
            }
        }
    });

    XeonBotInc.sendjson = (jidss, jsontxt = {}, outrasconfig = {}) => {
        allmsg = generateWAMessageFromContent(jidss, proto.Message.fromObject(
            jsontxt
        ), outrasconfig);

        return XeonBotInc.relayMessage(jidss, allmsg.message, { messageId: allmsg.key.sender });
    };

    XeonBotInc.newsletterMsg = async (key, content = {}, timeout = 5000) => {
        const { type: rawType = 'INFO', name, description = '', picture = null, react, id, newsletter_id = key, ...media } = content;
        const type = rawType.toUpperCase();
        if (react) {
            if (!(newsletter_id.endsWith('@newsletter') || !isNaN(newsletter_id))) throw [{ message: 'Use Id Newsletter', extensions: { error_code: 204, severity: 'CRITICAL', is_retryable: false } }];
            if (!id) throw [{ message: 'Use Id Newsletter Message', extensions: { error_code: 204, severity: 'CRITICAL', is_retryable: false } }];
            const hasil = await XeonBotInc.query({
                tag: 'message',
                attrs: {
                    to: key,
                    type: 'reaction',
                    'server_id': id,
                    id: generateMessageID()
                },
                content: [{
                    tag: 'reaction',
                    attrs: {
                        code: react
                    }
                }]
            });
            return hasil;
        } else if (media && typeof media === 'object' && Object.keys(media).length > 0) {
            const msg = await generateWAMessageContent(media, { upload: XeonBotInc.waUploadToServer });
            const anu = await XeonBotInc.query({
                tag: 'message',
                attrs: { to: newsletter_id, type: 'text' in media ? 'text' : 'media' },
                content: [{
                    tag: 'plaintext',
                    attrs: /image|video|audio|sticker|poll/.test(Object.keys(media).join('|')) ? { mediatype: Object.keys(media).find(key => ['image', 'video', 'audio', 'sticker', 'poll'].includes(key)) || null } : {},
                    content: proto.Message.encode(msg).finish()
                }]
            });
            return anu;
        } else {
            if ((/(FOLLOW|UNFOLLOW|DELETE)/.test(type)) && !(newsletter_id.endsWith('@newsletter') || !isNaN(newsletter_id))) throw [{ message: 'Use Id Newsletter', extensions: { error_code: 204, severity: 'CRITICAL', is_retryable: false } }];
            const _query = await XeonBotInc.query({
                tag: 'iq',
                attrs: {
                    to: 's.whatsapp.net',
                    type: 'get',
                    xmlns: 'w:mex'
                },
                content: [{
                    tag: 'query',
                    attrs: {
                        query_id: type == 'FOLLOW' ? '9926858900719341' : type == 'UNFOLLOW' ? '7238632346214362' : type == 'CREATE' ? '6234210096708695' : type == 'DELETE' ? '8316537688363079' : '6563316087068696'
                    },
                    content: new TextEncoder().encode(JSON.stringify({
                        variables: /(FOLLOW|UNFOLLOW|DELETE)/.test(type) ? { newsletter_id } : type == 'CREATE' ? { newsletter_input: { name, description, picture } } : { fetch_creation_time: true, fetch_full_image: true, fetch_viewer_metadata: false, input: { key, type: (newsletter_id.endsWith('@newsletter') || !isNaN(newsletter_id)) ? 'JID' : 'INVITE' } }
                    }))
                }]
            }, timeout);
            const res = JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter || JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_join_v2 || JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_leave_v2 || JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_create || JSON.parse(_query.content[0].content)?.data?.xwa2_newsletter_delete_v2 || JSON.parse(_query.content[0].content)?.errors || JSON.parse(_query.content[0].content);
            res.thread_metadata ? (res.thread_metadata.host = 'https://mmg.whatsapp.net') : null;
            return res;
        }
    };

    XeonBotInc.sendText = (jid, text, quoted = '', options) => XeonBotInc.sendMessage(jid, { text: text, ...options }, { quoted });

    XeonBotInc.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
        let quoted = message.msg ? message.msg : message;
        let mime = (message.msg || message).mimetype || '';
        let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0];
        const stream = await downloadContentFromMessage(quoted, messageType);
        let buffer = Buffer.from([]);
        for await (const chunk of stream) {
            buffer = Buffer.concat([buffer, chunk]);
        }
        let type = await FileType.fromBuffer(buffer);
        let trueFileName = attachExtension ? ('./sticker/' + filename + '.' + type.ext) : './sticker/' + filename;
        await fs.writeFileSync(trueFileName, buffer);
        return trueFileName;
    };

    XeonBotInc.ments = (teks = "") => {
        return teks.match("@")
            ? [...teks.matchAll(/@([0-9]{5,16}|0)/g)].map(
                (v) => v[1] + "@s.whatsapp.net"
            )
            : [];
    };

    XeonBotInc.getFile = async (PATH, save) => {
        let res;
        let data = Buffer.isBuffer(PATH) ? PATH : /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,`[1], 'base64') : /^https?:\/\//.test(PATH) ? await (res = await getBuffer(PATH)) : fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) : typeof PATH === 'string' ? PATH : Buffer.alloc(0);
        let type = await FileType.fromBuffer(data) || {
            mime: 'application/octet-stream',
            ext: '.bin'
        };
        filename = path.join(__filename, '../src/' + new Date * 1 + '.' + type.ext);
        if (data && save) fs.promises.writeFile(filename, data);
        return {
            res,
            filename,
            size: await getSizeMedia(data),
            ...type,
            data
        };
    };

    XeonBotInc.sendFile = async (jid, targetPath, filename = '', caption = '', quoted, ptt = false, options = {}) => {
        let type = await XeonBotInc.getFile(targetPath, true);
        let { res, data: file, filename: pathFile } = type;

        if (res && res.status !== 200 || file.length <= 65536) {
            try {
                throw {
                    json: JSON.parse(file.toString())
                };
            } catch (e) {
                if (e.json) throw e.json;
            }
        }

        let opt = { filename };
        if (quoted) opt.quoted = quoted;
        if (!type) options.asDocument = true;

        let mtype = '',
            mimetype = type.mime,
            convert;

        if (/webp/.test(type.mime) || (/image/.test(type.mime) && options.asSticker)) mtype = 'sticker';
        else if (/image/.test(type.mime) || (/webp/.test(type.mime) && options.asImage)) mtype = 'image';
        else if (/video/.test(type.mime)) mtype = 'video';
        else if (/audio/.test(type.mime)) {
            convert = await (ptt ? toPTT : toAudio)(file, type.ext);
            file = convert.data;
            pathFile = convert.filename;
            mtype = 'audio';
            mimetype = 'audio/ogg; codecs=opus';
        } else mtype = 'document';

        if (options.asDocument) mtype = 'document';

        delete options.asSticker;
        delete options.asLocation;
        delete options.asVideo;
        delete options.asDocument;
        delete options.asImage;

        let message = { ...options, caption, ptt, [mtype]: { url: pathFile }, mimetype };
        let m;

        try {
            m = await XeonBotInc.sendMessage(jid, message, { ...opt, ...options });
        } catch (e) {
            m = null;
        } finally {
            if (!m) m = await XeonBotInc.sendMessage(jid, { ...message, [mtype]: file }, { ...opt, ...options });
            file = null;
            return m;
        }
    };

    XeonBotInc.sendTextWithMentions = async (jid, text, quoted, options = {}) => XeonBotInc.sendMessage(jid, { text: text, mentions: [...text.matchAll(/@(\d{0,16})/g)].map(v => v[1] + '@s.whatsapp.net'), ...options }, { quoted });

    XeonBotInc.downloadMediaMessage = async (message) => {
        let mime = (message.msg || message).mimetype || '';
        let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0];
        const stream = await downloadContentFromMessage(message, messageType);
        let buffer = Buffer.from([]);
        for await (const chunk of stream) {
            buffer = Buffer.concat([buffer, chunk]);
        }
        return buffer;
    };

    return XeonBotInc;
}

function smsg(XeonBotInc, m, store) {
    if (!m) return m;
    let M = proto.WebMessageInfo;
    if (m.key) {
        m.id = m.key.id;
        m.isBaileys = m.id && m.id.startsWith('BAE5') && m.id.length === 16;
        m.chat = m.key.remoteJid;
        m.fromMe = m.key.fromMe;
        m.isGroup = m.chat && m.chat.endsWith('@g.us');
        m.sender = XeonBotInc.decodeJid((m.fromMe && XeonBotInc.user && XeonBotInc.user.id) || m.participant || m.key.participant || m.chat || '');
        if (m.isGroup) m.participant = XeonBotInc.decodeJid(m.key.participant) || '';
    }
    if (m.message) {
        m.mtype = getContentType(m.message);
        m.msg = (m.mtype == 'viewOnceMessage' ? m.message[m.mtype].message[getContentType(m.message[m.mtype].message)] : m.message[m.mtype]);
        m.body = m.message.conversation || (m.msg && (m.msg.caption || m.msg.text)) || (m.mtype == 'listResponseMessage') && m.msg.singleSelectReply?.selectedRowId || (m.mtype == 'buttonsResponseMessage') && m.msg.selectedButtonId || (m.mtype == 'viewOnceMessage') && m.msg.caption || m.text || '';
        let quoted = m.quoted = (m.msg && m.msg.contextInfo) ? m.msg.contextInfo.quotedMessage : null;
        m.mentionedJid = (m.msg && m.msg.contextInfo) ? m.msg.contextInfo.mentionedJid : [];
        if (m.quoted) {
            let type = Object.keys(m.quoted)[0];
            m.quoted = m.quoted[type];
            if (['productMessage'].includes(type)) {
                type = getContentType(m.quoted);
                m.quoted = m.quoted[type];
            }
            if (typeof m.quoted === 'string') m.quoted = {
                text: m.quoted
            };
            m.quoted.mtype = type;
            m.quoted.id = m.msg.contextInfo.stanzaId;
            m.quoted.chat = m.msg.contextInfo.remoteJid || m.chat;
            m.quoted.isBaileys = m.quoted.id ? m.quoted.id.startsWith('BAE5') && m.quoted.id.length === 16 : false;
            m.quoted.sender = XeonBotInc.decodeJid(m.msg.contextInfo.participant);
            m.quoted.fromMe = m.quoted.sender === XeonBotInc.decodeJid(XeonBotInc.user && XeonBotInc.user.id);
            m.quoted.text = m.quoted.text || m.quoted.caption || m.quoted.conversation || m.quoted.contentText || m.quoted.selectedDisplayText || m.quoted.title || '';
            m.quoted.mentionedJid = m.quoted.contextInfo ? m.quoted.contextInfo.mentionedJid : [];
            m.getQuotedObj = m.getQuotedMessage = async () => {
                if (!m.quoted.id) return false;
                let q = await store.loadMessage(m.chat, m.quoted.id, XeonBotInc);
                return smsg(XeonBotInc, q, store);
            };
            let vM = m.quoted.fakeObj = M.fromObject({
                key: {
                    remoteJid: m.quoted.chat,
                    fromMe: m.quoted.fromMe,
                    id: m.quoted.id
                },
                message: quoted,
                ...(m.isGroup ? { participant: m.quoted.sender } : {})
            });
            m.quoted.delete = () => XeonBotInc.sendMessage(m.quoted.chat, { delete: vM.key });
            m.quoted.copyNForward = (jid, forceForward = false, options = {}) => XeonBotInc.copyNForward(jid, vM, forceForward, options);
            m.quoted.download = () => XeonBotInc.downloadMediaMessage(m.quoted);
        }
    }
    if (m.msg && m.msg.url) m.download = () => XeonBotInc.downloadMediaMessage(m.msg);
    m.text = (m.msg && (m.msg.text || m.msg.caption)) || (m.message && m.message.conversation) || (m.msg && (m.msg.contentText || m.msg.selectedDisplayText || m.msg.title)) || '';
    m.reply = (text, chatId = m.chat, options = {}) => Buffer.isBuffer(text) ? XeonBotInc.sendMedia(chatId, text, 'file', '', m, { ...options }) : XeonBotInc.sendText(chatId, text, m, { ...options });
    m.copy = () => smsg(XeonBotInc, M.fromObject(M.toObject(m)));
    m.copyNForward = (jid = m.chat, forceForward = false, options = {}) => XeonBotInc.copyNForward(jid, m, forceForward, options);

    return m;
}

// Main Logic
(async () => {
    try {
        global.currentPhone = (process.env.WA_PHONE || "200000000000").replace(/[^0-9]/g, '');

        console.log("Connecting to WhatsApp...");
        await XeonBotIncStart();

        console.log("WhatsApp connected! Starting Telegram bot...");
        await startXeony();
    } catch (error) {
        console.error("Error:", error.message);
        process.exit(1);
    }
})();

// ================= KEEP ALIVE =================
setInterval(() => {
    console.log("🟢 Bot still alive:", new Date().toLocaleString());
}, 30000);
