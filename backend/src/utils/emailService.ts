import nodemailer from 'nodemailer';

export const sendDoctorWelcomeEmail = async (to: string, username: string, tempPassword: string) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail', // or use SMTP config
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"Doctor Dost Admin" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Doctor Dost Account Credentials',
    html: `
      <h2>Welcome to Doctor Dost!</h2>
      <p>You’ve been added as a Doctor. Use the credentials below to login:</p>
      <ul>
        <li><strong>Email:</strong> ${username}</li>
        <li><strong>Temporary Password:</strong> ${tempPassword}</li>
      </ul>
      <p><b>Note:</b> You will be asked to reset your password after first login.</p>

      <p>Best Regards, DoctorDost</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};
