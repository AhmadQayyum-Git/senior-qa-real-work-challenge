import type { Page } from '@playwright/test';

export class ShopPage {
  constructor(private readonly page: Page) {}

  get title() { return this.page.getByTestId('title'); }
  get cartBadge() { return this.page.getByTestId('shopping-cart-badge'); }
  get items() { return this.page.getByTestId('inventory-item'); }
  item(name: string) {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }
  async add(slug: string) { await this.page.getByTestId(`add-to-cart-${slug}`).click(); }
  async openCart() { await this.page.getByTestId('shopping-cart-link').click(); }
  async checkout() { await this.page.getByTestId('checkout').click(); }
}
