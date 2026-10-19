export async function senTG(subject, message, origin) {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  try {
    let ip = "Unknown";

    try {
      const ipRes = await fetch("https://api.ipify.org?format=json");

      if (ipRes.ok) {
        const ipData = await ipRes.json();
        ip = ipData.ip;
      }
    } catch (e) {
      console.error("IP lookup failed:", e);
    }

    const telegramMessage = `
🚀 ${subject} 🚀

${message}

IP Address: ${ip}
Website 🌐: ${origin}
`;

    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: telegramMessage,
        }),
      }
    );

    const result = await res.json();

    if (!res.ok || !result.ok) {
      console.error("Telegram error:", result);

      return {
        status: 500,
        message: result,
      };
    }

    return {
      status: 200,
      message: result,
    };
  } catch (error) {
    console.error("Telegram error:", error);

    return {
      status: 500,
      message: error,
    };
  }
}