
import express from "express";
import multer from "multer";
import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }
});

const bot = new TelegramBot(process.env.BOT_TOKEN);
const CHAT_ID = process.env.ADMIN_CHAT_ID;

app.post("/send-order", upload.single("receipt"), async (req, res) => {
  try {
    const { username, phone, months, amount } = req.body;

    if (!req.file || !username || !phone || !months || !amount) {
      return res.status(400).json({ error: "Ma'lumotlar to'liq emas" });
    }

    const caption =
      `🛒 YANGI PREMIUM BUYURTMASI\n\n` +
      `👤 Telegram: ${username}\n` +
      `📞 Telefon: ${phone}\n` +
      `📅 Muddat: ${months} oy\n` +
      `💰 Summa: ${amount} so'm\n` +
      `📌 Holat: Tekshirish kutilmoqda`;

    await bot.sendPhoto(
      CHAT_ID,
      req.file.buffer,
      { caption },
      { filename: "chek.jpg", contentType: req.file.mimetype }
    );

    res.json({ success: true, message: "Buyurtma Telegramga yuborildi" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Yuborishda xatolik" });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server ishga tushdi");
});
