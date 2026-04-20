import { Resend } from 'resend';

export async function handler(event, context) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const data = JSON.parse(event.body);

  try {
    const result = await resend.emails.send({
      from: "Love Us Letter <noreply@loveusletter.com>",
      to: data.email,
      subject: data.subject,
      html: `<p>${data.message}</p>`
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, result })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error })
    };
  }
}
