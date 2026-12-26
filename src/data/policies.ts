import type { PolicyPageContent } from '../types/store';

export const POLICY_PAGES: Record<string, PolicyPageContent> = {
  delivery: {
    title: 'Delivery Information',
    subtitle: 'Overview of how orders are prepared and dispatched across Pakistan.',
    editableNotice:
      'Store owner note: This section is structured as an editable template. Update estimated dispatch windows, courier partners, and regional delivery schedules before launching live orders.',
    sections: [
      {
        heading: 'Delivery Coverage',
        paragraphs: [
          'Cosmetic Beauty Store serves customers across Pakistan, including Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, Islamabad Capital Territory, Gilgit-Baltistan, and Azad Jammu & Kashmir.',
        ],
      },
      {
        heading: 'Delivery Charges',
        paragraphs: [
          'A flat delivery charge of Rs. 150 is applied once per order, regardless of the number of products in your shopping bag. Delivery charges are clearly shown alongside the product subtotal and 17% tax before checkout.',
        ],
      },
      {
        heading: 'Order Processing & Timelines',
        paragraphs: [
          'Estimated processing times, dispatch days, and city-specific transit estimates should be added here once courier arrangements are finalized.',
        ],
        bullets: [
          'Ensure your full name, phone number, province, city, and complete delivery address are accurate at checkout.',
          'Postal code and email address are optional but can assist with delivery coordination.',
        ],
      },
      {
        heading: 'Packaging & Inspection',
        paragraphs: [
          'Items are packed with care prior to dispatch. Specific instructions for inspecting parcels upon arrival can be customized here by the business owner.',
        ],
      },
    ],
  },
  returns: {
    title: 'Return Policy',
    subtitle: 'General guidelines for returns, exchanges, and order issues.',
    editableNotice:
      'Store owner note: Insert your confirmed return window, eligibility criteria, and exchange or refund procedure here before accepting live orders. No specific return period is promised in this initial version.',
    sections: [
      {
        heading: 'Eligibility Conditions',
        paragraphs: [
          'Return and exchange conditions for cosmetic, skincare, haircare, and beauty tool items should be clearly outlined here in accordance with store hygiene and quality standards.',
        ],
        bullets: [
          'Add your confirmed eligibility requirements (such as unopened packaging or original condition).',
          'Specify any non-returnable product categories if applicable.',
        ],
      },
      {
        heading: 'How to Request a Return or Exchange',
        paragraphs: [
          'Once your official customer support channels are active, include step-by-step return instructions and your required reference details (such as order confirmation number).',
        ],
      },
      {
        heading: 'Damaged or Incorrect Items',
        paragraphs: [
          'Describe the process and timeframe for reporting damaged, missing, or incorrect items upon delivery once finalized by the business.',
        ],
      },
      {
        heading: 'Refunds & Processing',
        paragraphs: [
          'Detail whether refunds are issued via original payment method, bank transfer, or store credit, along with any applicable timelines determined by the store.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How customer and browser information is handled by Cosmetic Beauty Store.',
    editableNotice:
      'Store owner note: Review and adapt this template to match your actual data collection practices, hosting setup, analytics, and legal obligations before live launch.',
    sections: [
      {
        heading: 'Current Storefront Storage',
        paragraphs: [
          'This initial frontend storefront does not transmit checkout information to a backend server or database. Shopping cart items are saved locally in your browser using Local Storage so your selections remain available after refreshing the page.',
          'When you complete the demonstration checkout flow, a temporary order confirmation summary is saved in your browser Session Storage so the confirmation page remains readable on refresh.',
        ],
      },
      {
        heading: 'Checkout Information',
        paragraphs: [
          'The checkout form asks for full name, phone number, province, city, complete delivery address, and optional email address and postal code to demonstrate a realistic shopping experience. Do not submit sensitive payment card information on this demonstration storefront.',
        ],
      },
      {
        heading: 'Future Updates',
        paragraphs: [
          'Before connecting live order processing, analytics, cookies, or payment providers, update this policy to describe what data is collected, why it is collected, how long it is retained, and how customers may request updates or deletion.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Basic terms governing browsing and using the Cosmetic Beauty Store website.',
    editableNotice:
      'Store owner note: These editable terms provide a clean starting structure. Have your final terms reviewed and tailored to your business registration and governing laws before live operation.',
    sections: [
      {
        heading: 'Pricing & Currency',
        paragraphs: [
          'All product prices listed on Cosmetic Beauty Store are displayed in Pakistani Rupees (PKR). Applicable tax at 17% is calculated on the product subtotal, and a flat delivery fee of Rs. 150 is added once per order.',
        ],
      },
      {
        heading: 'Demonstration Checkout Notice',
        paragraphs: [
          'This initial web build provides a simulated frontend checkout and order confirmation flow. Submitting the checkout form does not process a real payment, reserve physical inventory, or transmit a live order.',
        ],
      },
      {
        heading: 'Product Information',
        paragraphs: [
          'We aim to present product names, categories, imagery, and prices accurately and clearly. Product packaging and visual presentation may vary from illustrative boutique photography.',
        ],
      },
      {
        heading: 'Changes to These Terms',
        paragraphs: [
          'The store reserves the right to update products, pricing, policies, and website content as the business evolves. Add your effective date and governing jurisdiction details prior to live launch.',
        ],
      },
    ],
  },
};
