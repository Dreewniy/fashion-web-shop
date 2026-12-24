import nodemailer from 'nodemailer'

export async function sendCodeEmail(email, code) {
    // создаём здесь, чтобы .env к этому моменту уже был загружен
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    })

    const year = new Date().getFullYear()

    // Письмо верстается таблицами со стилями прямо в тегах: так оно одинаково выглядит в разных почтах
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your SAKO verification code</title>
</head>
<body style="margin:0;padding:0;background:#f3f2ef;">

  <!-- Короткий текст, который видно в списке писем -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f3f2ef;">
    Your code is ${code}. It expires in 5 minutes.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f2ef" style="background:#f3f2ef;">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
               style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e6e4df;">
          <tr>
            <td bgcolor="#ffffff" style="background:#ffffff;padding:48px 40px;font-family:Helvetica,Arial,sans-serif;">
              <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#8a8a8a;">The SAKO story</div>
              <div style="font-size:30px;font-weight:700;letter-spacing:8px;color:#111111;margin-top:12px;">SAKO</div>
              <div style="font-size:13px;line-height:1.7;color:#555555;margin-top:14px;">Fashion that moves with you.</div>
              <div style="font-size:14px;color:#111111;margin-top:34px;">Your verification code</div>

              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;">
                <tr>
                  <td align="center" style="border:1px solid #111111;padding:14px 22px;font-family:'Courier New',Courier,monospace;font-size:30px;font-weight:700;letter-spacing:8px;color:#111111;">
                    ${code}
                  </td>
                </tr>
              </table>

              <div style="font-size:12px;color:#8a8a8a;margin-top:16px;">This code expires in 5 minutes.</div>
              <div style="font-size:11px;line-height:1.7;color:#9a9a9a;margin-top:24px;">
                Didn't request this? You can safely ignore this email.<br>
                Never share this code with anyone.
              </div>
            </td>
          </tr>
          <tr>
            <td align="center" bgcolor="#f7f6f3" style="background:#f7f6f3;border-top:1px solid #e6e4df;padding:16px 24px;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:1px;color:#8a8a8a;">
              &copy; ${year} SAKO. All rights reserved.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>

</body>
</html>`

    await transporter.sendMail({
        from: `"SAKO" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Your SAKO verification code',
        text: `SAKO - Fashion that moves with you.\n\nYour verification code: ${code}\nIt expires in 5 minutes.\n\nDidn't request this? You can safely ignore this email. Never share this code with anyone.`,
        html,
    })
}
