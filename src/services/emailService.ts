// Email service using EmailJS for contact forms
import emailjs from '@emailjs/browser';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  interesse: string;
}

// EmailJS configuration - Replace with your actual IDs
const EMAILJS_CONFIG = {
  serviceId: (import.meta as any).env?.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
  templateId: (import.meta as any).env?.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
  userId: (import.meta as any).env?.VITE_EMAILJS_USER_ID || 'your_user_id',
};

// Initialize EmailJS (optional, can be done in main.tsx)
export const initEmailJS = () => {
  emailjs.init(EMAILJS_CONFIG.userId);
};

// Send contact form email
export const sendContactEmail = async (formData: ContactFormData): Promise<void> => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone || 'No proporcionado',
      subject: formData.subject,
      message: formData.message,
      interesse: formData.interesse,
      to_name: 'StatikDat Tech Team',
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    );

    if (response.status !== 200) {
      throw new Error('Error al enviar el email');
    }

    console.log('Email sent successfully:', response);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('No se pudo enviar el mensaje. Por favor, intenta de nuevo.');
  }
};

// Send subscription email (for newsletter, etc.)
export const sendSubscriptionEmail = async (email: string, name?: string): Promise<void> => {
  try {
    const templateParams = {
      from_name: name || 'Nuevo suscriptor',
      from_email: email,
      to_name: 'StatikDat Tech Team',
      subject: 'Nueva suscripción al newsletter',
      message: `Nueva suscripción al newsletter desde ${email}`,
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    );

    if (response.status !== 200) {
      throw new Error('Error al procesar la suscripción');
    }

    console.log('Subscription email sent successfully:', response);
  } catch (error) {
    console.error('Error sending subscription email:', error);
    throw new Error('No se pudo procesar la suscripción. Por favor, intenta de nuevo.');
  }
};

// Fallback service using Formspree (optional backup)
export const sendContactEmailFormspree = async (formData: ContactFormData): Promise<void> => {
  const formspreeEndpoint = (import.meta as any).env?.VITE_FORMSPREE_ENDPOINT;
  
  if (!formspreeEndpoint) {
    throw new Error('Formspree endpoint no configurado');
  }

  try {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Error al enviar el formulario');
    }

    console.log('Formspree email sent successfully');
  } catch (error) {
    console.error('Error sending Formspree email:', error);
    throw new Error('No se pudo enviar el mensaje. Por favor, intenta de nuevo.');
  }
};