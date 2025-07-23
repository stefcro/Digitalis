import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactSubmission {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export async function sendContactNotification(contact: ContactSubmission): Promise<boolean> {
  try {
    await mailService.send({
      to: 'stefan.tasevski@gmail.com',
      from: 'noreply@digitalis.mk', // This should be verified in SendGrid
      subject: `Нова порака од ${contact.name} - Digitalis контакт форма`,
      html: `
        <h2>Нова порака од веб страната</h2>
        <p><strong>Име:</strong> ${contact.name}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        ${contact.phone ? `<p><strong>Телефон:</strong> ${contact.phone}</p>` : ''}
        ${contact.company ? `<p><strong>Компанија:</strong> ${contact.company}</p>` : ''}
        <p><strong>Порака:</strong></p>
        <p>${contact.message.replace(/\n/g, '<br>')}</p>
        
        <hr>
        <p><small>Испратено од Digitalis веб страна</small></p>
      `,
      text: `
        Нова порака од веб страната
        
        Име: ${contact.name}
        Email: ${contact.email}
        ${contact.phone ? `Телефон: ${contact.phone}` : ''}
        ${contact.company ? `Компанија: ${contact.company}` : ''}
        
        Порака:
        ${contact.message}
        
        ---
        Испратено од Digitalis веб страна
      `
    });
    
    console.log('Email sent successfully to stefan.tasevski@gmail.com');
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}