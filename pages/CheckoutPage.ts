import type { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get title() { return this.page.getByTestId('title'); }
  get error() { return this.page.getByTestId('error'); }
  get subtotal() { return this.page.getByTestId('subtotal-label'); }
  get tax() { return this.page.getByTestId('tax-label'); }
  get total() { return this.page.getByTestId('total-label'); }
  get confirmation() { return this.page.getByTestId('complete-header'); }
  async fillDetails(data: { firstName: string; lastName: string; postalCode: string }) {
    await this.page.getByTestId('firstName').fill(data.firstName);
    await this.page.getByTestId('lastName').fill(data.lastName);
    await this.page.getByTestId('postalCode').fill(data.postalCode);
  }
  async continue() { await this.page.getByTestId('continue').click(); }
  async finish() { await this.page.getByTestId('finish').click(); }
}
