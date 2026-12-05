import "dotenv/config";
import twilio from "twilio";

const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN,
);

async function sendSMS(body, from, to) {
    await client.messages.create({
        body: body,
        from: from,
        to: to,
    });
}

export { sendSMS };
