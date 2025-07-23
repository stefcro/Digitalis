import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactSubmission {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  message: string;
}

export async function sendContactNotification(contact: ContactSubmission): Promise<boolean> {
  try {
    console.log('Attempting to send email notification...');
    console.log('SendGrid API Key exists:', !!process.env.SENDGRID_API_KEY);
    console.log('Email to send to:', 'stefan.tasevski@gmail.com');
    
    const emailData = {
      to: 'stefan.tasevski@gmail.com',
      from: 'noreply@digitalis.mk', // Different from address to avoid self-sending issues
      replyTo: contact.email, // Set reply-to to the contact's email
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
    };
    
    console.log('Sending email with data:', emailData);
    const result = await mailService.send(emailData);
    console.log('SendGrid response:', result);
    
    console.log('Email sent successfully to stefan.tasevski@gmail.com');
    return true;
  } catch (error) {
    console.error('SendGrid email error details:', error);
    if (error && typeof error === 'object' && 'response' in error) {
      console.error('SendGrid response body:', (error as any).response?.body);
    }
    return false;
  }
}