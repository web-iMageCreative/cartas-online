const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/api';

export default class MenusServices {
  static async createMenu(menuData) {
    const response = await fetch(`${API_URL}/menus/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(menuData),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data;
  }

  static async listMenu(business_slug) {
    const response = await fetch(`${API_URL}/menus/list`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ business_slug }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data;
  }


  static async getMenuById(menu_id) {
    if (!menu_id) return null;

    const response = await fetch(`${API_URL}/menus/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: menu_id })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data[0];
  }

  static async getMenuBySlug(menu_slug, business_slug) {
    const response = await fetch(`${API_URL}/menus/get-by-slug`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ slug: menu_slug, business_slug: business_slug })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data[0];
  }

  static async getPublicMenuBySlug(menu_slug, business_slug) {
    const response = await fetch(`${API_URL}/public-menu/get-menu-by-slug`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ slug: menu_slug, business_slug: business_slug })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data[0];
  }

  static async deleteMenu(menuId) { //cambio
    const response = await fetch(`${API_URL}/menus/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: menuId
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error al eliminar el menú');
    }

    return data;
  }

  static async updateMenu(menuData) {
    const response = await fetch(`${API_URL}/menus/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(menuData),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.message;
  }
}