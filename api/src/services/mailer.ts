import * as nodemailer from 'nodemailer'

let cachedTransport: nodemailer.Transporter | null = null

export async function getTransport() {
  if (cachedTransport) return cachedTransport
  // Dev: use ephemeral test account (Ethereal-like)
  const testAccount = await nodemailer.createTestAccount()
  cachedTransport = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: { user: testAccount.user, pass: testAccount.pass }
  })
  return cachedTransport
}

export async function sendVerificationEmail(to: string, verifyUrl: string) {
  const transporter = await getTransport()
  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Verify your Notebook PWA account',
    html: `<p>Click to verify your account:</p><p><a href="${verifyUrl}">${verifyUrl}</a></p>`
  })
  // For dev visibility in console:
  // eslint-disable-next-line no-console
  console.log('Verification email preview URL:', nodemailer.getTestMessageUrl(info))
}
