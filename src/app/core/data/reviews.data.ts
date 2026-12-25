import type { ProductReview } from '../models/product.model';

// Fictional reviews for demonstrating the interface, not customer testimonials.
export const mockReviews: Record<string, ProductReview[]> = {
  'vas-001': [
    { id: 'mock-001', customerName: 'Ananya S.', rating: 5, title: 'A beautiful festive drape', comment: 'The warm colour and soft fall made this a lovely choice for a family celebration.', createdAt: '2026-11-18T00:00:00Z' },
    { id: 'mock-002', customerName: 'Meera R.', rating: 4, title: 'Lovely colour', comment: 'The golden detail is elegant and the saree feels comfortable to wear.', createdAt: '2026-09-06T00:00:00Z' },
    { id: 'mock-003', customerName: 'Nandita K.', rating: 5, title: 'A special occasion favourite', comment: 'A cheerful shade and a graceful drape for festive evenings.', createdAt: '2026-07-12T00:00:00Z' },
  ],
  'vas-002': [
    { id: 'mock-004', customerName: 'Kavya P.', rating: 5, title: 'Rich and traditional', comment: 'The contrast border makes this a memorable wedding guest saree.', createdAt: '2026-10-14T00:00:00Z' },
    { id: 'mock-005', customerName: 'Lakshmi V.', rating: 4, title: 'A lovely drape', comment: 'The colour feels especially suited to an evening celebration.', createdAt: '2026-05-22T00:00:00Z' },
  ],
  'vas-004': [{ id: 'mock-006', customerName: 'Priya M.', rating: 5, title: 'Understated elegance', comment: 'A light and versatile drape with a subtle border.', createdAt: '2026-08-08T00:00:00Z' }],
};
