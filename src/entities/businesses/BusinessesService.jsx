const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/api';

export default class BusinessesServices {

  static async listBusinesses(userId) {
    const response = await fetch( `${API_URL}/businesses/list`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user_id: userId })
    });

    const result = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data;
  }
  
  static async createBusiness(data) {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '') return;

      if (value instanceof File) {
        formData.append(key, value);
        return;
      }

      formData.append(key, String(value));
    });

    const response = await fetch(`${API_URL}/businesses/create`, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.message;
  }

  static async updateBusiness(data) {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value === null || value === undefined || value === '') return;

      if (value instanceof File) {
        formData.append(key, value);
        return;
      }

      formData.append(key, String(value));
    });

    /*
    console.log('FormData contents:');
    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }
    */

    const response = await fetch(`${API_URL}/businesses/update`, {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.message;
  }

  static async deleteBusiness(id) {
    const response = await fetch(`${API_URL}/businesses/delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.message;
  }

  static async getBusinessBySlug( slug ) {
    if (!slug) return null;

    const response = await fetch(`${API_URL}/businesses/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ slug })
    });

    const result = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data[0];
  }

  static async getBusinessNameBySlug(slug) {
    if (!slug) return null;

    const response = await fetch(`${API_URL}/businesses/get-name-by-slug`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ slug }),
    });

    const result = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.data?.name;
  }

  static async checkOwner(slug) {
    const response = await fetch(`${API_URL}/businesses/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({slug: slug}),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    return result.message;
  }
}