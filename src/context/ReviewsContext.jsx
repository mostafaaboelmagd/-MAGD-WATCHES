import { createContext, useContext, useEffect, useState } from 'react';

const ReviewsContext = createContext();

const SETTINGS_KEY = 'magd_reviews_settings_v1';
const REVIEWS_KEY = 'magd_customer_reviews_v1';

const DEFAULT_SETTINGS = {
  isSectionVisible: true,
  isFormOpen: true,
};

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'أحمد محمود',
    city: 'القاهرة',
    watchName: 'كلاسيك جولد إيديشن',
    rating: 5,
    comment: 'الخامة ممتازة جداً والتغليف شيك يليق كهدية، والتوصيل كان في الموعد بالظبط.',
    isApproved: true,
    createdAt: '2026-12-10',
  },
];

export function ReviewsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === SETTINGS_KEY && e.newValue) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(e.newValue) });
      }
      if (e.key === REVIEWS_KEY && e.newValue) {
        setReviews(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleSectionVisible = () => {
    setSettings((prev) => ({ ...prev, isSectionVisible: !prev.isSectionVisible }));
  };

  const toggleFormOpen = () => {
    setSettings((prev) => ({ ...prev, isFormOpen: !prev.isFormOpen }));
  };

  const addReview = ({ customerName, city, watchName, rating, comment }) => {
    if (!settings.isFormOpen) return false;
    const newReview = {
      id: `rev-${Date.now()}`,
      customerName: customerName.trim(),
      city: city?.trim() || '',
      watchName: watchName?.trim() || '',
      rating: Number(rating) || 5,
      comment: comment.trim(),
      isApproved: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => [newReview, ...prev]);
    return true;
  };

  const toggleReviewApproval = (id) => {
    setReviews((prev) =>
      prev.map((rev) =>
        rev.id === id ? { ...rev, isApproved: !rev.isApproved } : rev
      )
    );
  };

  const deleteReview = (id) => {
    setReviews((prev) => prev.filter((rev) => rev.id !== id));
  };

  const approvedReviews = reviews.filter((r) => r.isApproved);

  return (
    <ReviewsContext.Provider
      value={{
        settings,
        reviews,
        approvedReviews,
        toggleSectionVisible,
        toggleFormOpen,
        addReview,
        toggleReviewApproval,
        deleteReview,
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export const useReviews = () => useContext(ReviewsContext);