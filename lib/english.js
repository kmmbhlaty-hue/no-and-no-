function escapeMarkdownV2(text) {
    return text.replace(/([_*[\]()~`>#+\-=|{}.!\\])/g, '\\$1'); 
}

exports.noToken = "The bot token cannot be empty, please create a bot via https://t.me/BotFather";

exports.first_chat = (botname, pushname) => {
    return escapeMarkdownV2(`Hi bro ${pushname}, ❄️ 𓆩 Crach_v1 𓆪 ❄️
مرحبا بك في بوت كراش واتساب الخاص بي @B_o_d_a1FR
اقوي وأفضل كراش حرق نسخ واتساب 🔥 

للوصول الي القائمه اضغط علي 

/menu

Welcome to my WhatsApp crash bot @B_o_d_a1FR
The strongest and best WhatsApp crash (burn) version 🔥

To access the menu, click on…

/menu `);
};