import { Component, inject } from '@angular/core';

import { ContentService } from '../../core/services/content.service';
import { whatsappUrl, telUrl } from '../../core/contact';
import { DecimalPipe } from '@angular/common';

interface Branch {
  id: string;
  name: string;
  shortName: string;
  address: string;
  phone: string;
  whatsapp: string;
  highlight: boolean;
  brands: string[];
}

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './branches.html',
  styleUrl: './branches.scss',
})
export class Branches {

  private readonly content = inject(ContentService);

  protected readonly page = this.content.page<any>('branches');

  protected readonly whatsappUrl = whatsappUrl;

  protected readonly telUrl = telUrl;

  protected mapsUrl(address: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address + ', Dammam, Saudi Arabia')}`;
  }

  protected branchWhatsApp(branch: Branch, message: string): string {

    const text = `
          Hello Moon Star Trading Company! 👋

          I would like to contact your ${branch.shortName}.

          📍 Branch: ${branch.shortName}
          📌 Address: ${branch.address}
          📞 Phone: ${branch.phone}

          ${message}

          Thank you!
        `.trim();

    return this.whatsappUrl(branch.whatsapp, text);
  }

  protected trackBranch(_: number, branch: Branch): string {
    return branch.id;
  }
}