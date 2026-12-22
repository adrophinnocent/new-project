import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

export const api = {
  // Site settings
  getSettings: () => apiClient.get('/settings').then(res => res.data),
  getCategories: () => apiClient.get('/categories').then(res => res.data),
  getReviews: () => apiClient.get('/reviews').then(res => res.data),
  getFaqs: () => apiClient.get('/faqs').then(res => res.data),

  // Tours
  getTours: (params?: Record<string, any>) => apiClient.get('/tours', { params }).then(res => res.data),
  getFeaturedTours: () => apiClient.get('/tours/featured').then(res => res.data),
  getTourBySlug: (slug: string) => apiClient.get(`/tours/${slug}`).then(res => res.data),

  // Destinations
  getDestinations: () => apiClient.get('/destinations').then(res => res.data),
  getDestinationBySlug: (slug: string) => apiClient.get(`/destinations/${slug}`).then(res => res.data),

  // Blogs & Articles
  getBlogPosts: (params?: Record<string, any>) => apiClient.get('/blogs', { params }).then(res => res.data),
  getBlogPostBySlug: (slug: string) => apiClient.get(`/blogs/${slug}`).then(res => res.data),

  // Inquiries & Bookings
  sendInquiry: (data: any) => apiClient.post('/inquiries', data).then(res => res.data),
  sendContact: (data: any) => apiClient.post('/contact', data).then(res => res.data),
  sendBooking: (data: any) => apiClient.post('/bookings', data).then(res => res.data),
};
