const mineflayer = require('mineflayer');
const express = require('express');

// --- UPTIMEROBOT & RENDER İÇİN WEB SUNUCUSU ---
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Towny Bot Suanda Calisiyor! (UptimeRobot beni pingleyebilir)');
});

app.listen(PORT, () => {
    console.log(`Web sunucusu baslatildi. Port: ${PORT}`);
});
// ----------------------------------------------

// Botun bağlanacağı sunucu bilgileri
const sunucu_ip = "5.9.41.143"; 
const sunucu_port = 25832;

function createBot() {
    const bot = mineflayer.createBot({
        host: sunucu_ip,
        port: sunucu_port,
        username: "LegacyTownyBot",
        version: "1.21.4"
    });

    bot.once('spawn', () => {
        console.log("Bot oyuna giriş yaptı! Şifreler giriliyor...");
        
        bot.chat('/register deneme123 deneme123');
        
        setTimeout(() => {
            bot.chat('/login deneme123');
            console.log("Giriş denemesi yapıldı. Bot artık sunucuda bekliyor!");
        }, 1000);
    });

    bot.on('kicked', (reason) => {
        console.log("Bot sunucudan atıldı, sebep: " + reason);
    });

    bot.on('error', (err) => {
        console.log("Bir hata oluştu: " + err);
    });

    bot.on('end', () => {
        console.log("Bağlantı koptu. 10 saniye sonra tekrar bağlanılıyor...");
        setTimeout(createBot, 10000); 
    });
}

createBot();
