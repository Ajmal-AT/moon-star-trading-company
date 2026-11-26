import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../core/services/content.service';
import { telUrl, whatsappUrl } from '../../core/contact';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {

  protected readonly page =
    inject(ContentService).page<any>('contact');

  protected readonly tel = telUrl;
  protected readonly wa = whatsappUrl;

  protected formData = {
    name: '',
    phone: '',
    division: '',
    need: '',
  };



  send(form: NgForm, content: any): void {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const { name, phone, division, need } = this.formData;

    const message = `
*MOON STAR TRADING COMPANY*

*New Business Enquiry*

Name: ${name}
Phone: ${phone}
Division: ${division}

*Requirement:*
${need}

----------------------------

Please share:
1. Product availability
2. Best price
3. Delivery details

Thank you!

Best regards,
${name}
  `.trim();

    const url = whatsappUrl(content.whatsapp, message);

    window.open(url, '_blank', 'noopener,noreferrer');
  }

}