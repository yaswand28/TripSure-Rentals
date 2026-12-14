
import { NextResponse } from "next/server";

export async function POST(request: Request) {

  try {
    const body = await request.json();

    const {
      customerName,
      customerPhone,
      vehicleName,
      pickupDate,
      returnDate,
    } = body ?? {};

    if (
      !customerName ||
      !vehicleName ||
      !pickupDate ||
      !returnDate
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Required booking details are missing.",
        },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

    if (!botToken || !chatId) {
      console.error(
        "Telegram configuration missing:",
        {
          tokenConfigured: Boolean(botToken),
          chatIdConfigured: Boolean(chatId),
        }
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Telegram configuration is missing. Check .env.local and restart the server.",
        },
        { status: 500 }
      );
    }

    const message = [
      "🚗 TRIPSURE RENTALS — NEW BOOKING",
      "",
      `Customer: ${String(customerName)}`,
      `Phone: ${customerPhone ? String(customerPhone) : "Not provided"}`,
      `Vehicle: ${String(vehicleName)}`,
      `Pickup: ${String(pickupDate)}`,
      `Return: ${String(returnDate)}`,
      "",
      "Booking notification from your website.",
    ].join("\n");

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      }
    );

    const telegramData = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramData.ok) {
      console.error("Telegram API returned an error:", {
        httpStatus: telegramResponse.status,
        errorCode: telegramData.error_code,
        description: telegramData.description,
      });

      return NextResponse.json(
        {
          success: false,
          message:
            "Telegram rejected the notification. Check the server terminal for the error details.",
        },
        { status: 502 }
      );
    }

    console.log("Telegram booking notification sent successfully.");

    return NextResponse.json({
      success: true,
      message: "Telegram booking notification sent successfully.",
    });
  } catch (error) {
    console.error(
      "Telegram route error:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Telegram request failed. Check the server terminal.",
      },
      { status: 500 }
    );
  }
}
