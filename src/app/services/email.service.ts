import { Injectable } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

@Injectable({
  providedIn: "root",
})
export class EmailService {
  // These will be configured with your actual EmailJS credentials
  private publicKey = "aSJtr0wlV2OiR_tFZ"; // From step 1.4
  private serviceId = "service_uwucfo9"; // From step 1.2
  private templateId = "template_cd8en9t";

  constructor() {
    emailjs.init(this.publicKey);
  }

  sendContactForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<EmailJSResponseStatus> {
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject,
      message: data.message,
      to_name: "Sudhanshu Kumar",
      reply_to: data.email,
    };

    return emailjs.send(this.serviceId, this.templateId, templateParams);
  }

  // Method to update configuration (can be called from environment file)
  setConfig(publicKey: string, serviceId: string, templateId: string) {
    this.publicKey = publicKey;
    this.serviceId = serviceId;
    this.templateId = templateId;
    emailjs.init(this.publicKey);
  }
}