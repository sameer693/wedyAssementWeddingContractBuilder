import { ContractTemplate } from '@/types';

export const contractTemplates: Record<string, ContractTemplate> = {
  photographer: {
    vendorType: 'photographer',
    sections: [
      {
        title: 'Service Description',
        content: 'This agreement is for professional wedding photography services including pre-ceremony, ceremony, and reception coverage. The photographer will provide high-quality digital images and professional editing services.'
      },
      {
        title: 'Package Details',
        content: 'The photography package includes: [X] hours of coverage, [X] edited high-resolution digital images, online gallery access, and [additional services as specified]. All images will be delivered within [X] weeks of the event.'
      },
      {
        title: 'Payment Terms',
        content: 'Total fee: $[AMOUNT]. Payment schedule: 50% retainer due upon signing, remaining balance due [X] days before the event. Late payments may result in additional fees or cancellation of services.'
      },
      {
        title: 'Cancellation Policy',
        content: 'Client cancellations: If cancelled more than 90 days before the event, 50% of retainer will be refunded. No refunds for cancellations within 90 days of the event. Photographer reserves the right to cancel due to illness, emergency, or unforeseen circumstances.'
      }
    ]
  },
  caterer: {
    vendorType: 'caterer',
    sections: [
      {
        title: 'Service Description',
        content: 'This agreement covers comprehensive catering services including menu planning, food preparation, service staff, and cleanup for the specified wedding event. All food will be prepared in accordance with health and safety regulations.'
      },
      {
        title: 'Menu and Service Details',
        content: 'The catering package includes: [appetizers/cocktail hour], [main course options], [dessert service], [beverage service], and [number] of service staff. Final guest count must be confirmed [X] days prior to the event.'
      },
      {
        title: 'Payment and Additional Costs',
        content: 'Total catering fee: $[AMOUNT] for [X] guests. Additional guests: $[amount] per person. Payment schedule: 25% deposit upon signing, 50% due [X] days before event, final 25% due day of event. Gratuity for staff is [included/not included].'
      },
      {
        title: 'Event Requirements',
        content: 'Client must provide: adequate kitchen facilities, serving space, tables, chairs, linens, and electrical access. Any special dietary requirements or allergies must be communicated at least 2 weeks prior to the event.'
      }
    ]
  },
  florist: {
    vendorType: 'florist',
    sections: [
      {
        title: 'Service Description',
        content: 'This agreement covers the design, creation, and delivery of wedding floral arrangements including bridal bouquet, bridesmaids bouquets, boutonnieres, ceremony decorations, and reception centerpieces as specified in the attached proposal.'
      },
      {
        title: 'Floral Package Details',
        content: 'The floral package includes: [bridal bouquet], [number] bridesmaids bouquets, [number] boutonnieres, [ceremony arrangements], and [number] reception centerpieces. All arrangements will feature [specified flowers/color palette].'
      },
      {
        title: 'Delivery and Setup',
        content: 'Flowers will be delivered and set up at the venue(s) on the wedding day. Delivery time: [time] for ceremony, [time] for reception. Venue access and setup instructions must be provided [X] days prior to the event.'
      },
      {
        title: 'Payment and Substitutions',
        content: 'Total floral fee: $[AMOUNT]. Payment schedule: 50% deposit upon signing, remaining balance due [X] days before wedding. Flower substitutions may be necessary due to seasonal availability and will be made with similar flowers of equal or greater value.'
      }
    ]
  }
};

export function generateContractContent(vendorType: 'photographer' | 'caterer' | 'florist', clientName: string, eventDate: string, eventVenue: string, servicePackage: string, amount: number): string {
  const template = contractTemplates[vendorType];
  if (!template) return '';

  let content = `<h2>Wedding Service Contract</h2>`;
  content += `<p><strong>Client:</strong> ${clientName}</p>`;
  content += `<p><strong>Event Date:</strong> ${new Date(eventDate).toLocaleDateString()}</p>`;
  content += `<p><strong>Event Venue:</strong> ${eventVenue}</p>`;
  content += `<p><strong>Service Package:</strong> ${servicePackage}</p>`;
  content += `<p><strong>Total Amount:</strong> $${amount.toLocaleString()}</p>`;
  content += `<br>`;

  template.sections.forEach(section => {
    content += `<h3>${section.title}</h3>`;
    content += `<p>${section.content.replace('[AMOUNT]', amount.toLocaleString())}</p>`;
    content += `<br>`;
  });

  content += `<h3>Agreement</h3>`;
  content += `<p>By signing this contract, both parties agree to the terms and conditions outlined above. This contract is legally binding and enforceable.</p>`;
  content += `<br>`;
  content += `<p><strong>Client Signature:</strong> ___________________________ Date: ___________</p>`;
  content += `<p><strong>Vendor Signature:</strong> ___________________________ Date: ___________</p>`;

  return content;
}