import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface TripReviewModalProps {
    booking: {
        id: string;
        package_name: string;
        destination: string;
    };
    onClose: () => void;
    onSubmitted?: () => void;
}

export const TripReviewModal: React.FC<TripReviewModalProps> = ({
    booking,
    onClose,
    onSubmitted,
}) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [review, setReview] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const submitReview = async () => {
        if (rating === 0) {
            setError('Please select a rating.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                setError('Please login to submit a review.');
                return;
            }

            const { error: insertError } = await supabase
                .from('trip_reviews')
                .insert({
                    booking_id: booking.id,
                    user_id: user.id,
                    package_name: booking.package_name,
                    destination: booking.destination,
                    rating,
                    review: review.trim() || null,
                });

            if (insertError) {
                if (insertError.code === '23505') {
                    setError('You have already reviewed this trip.');
                } else {
                    console.error(insertError);
                    setError(insertError.message);
                }

                return;
            }

            onSubmitted?.();
            onClose();
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Rate your trip
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {booking.package_name}
                        </p>

                        <p className="text-xs text-gray-400">
                            {booking.destination}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Stars */}
                <div className="mt-7 text-center">
                    <p className="mb-3 text-sm font-medium text-gray-700">
                        How was your experience?
                    </p>

                    <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => {
                            const active = star <= (hoverRating || rating);

                            return (
                                <button
                                    key={star}
                                    type="button"
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                    className="transition-transform hover:scale-110"
                                    aria-label={`${star} star${star > 1 ? 's' : ''}`}
                                >
                                    <Star
                                        className={`h-9 w-9 ${active
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : 'text-gray-300'
                                            }`}
                                    />
                                </button>
                            );
                        })}
                    </div>

                    {rating > 0 && (
                        <p className="mt-2 text-sm font-medium text-yellow-600">
                            {rating === 1 && 'Poor'}
                            {rating === 2 && 'Could be better'}
                            {rating === 3 && 'Good'}
                            {rating === 4 && 'Great'}
                            {rating === 5 && 'Excellent'}
                        </p>
                    )}
                </div>

                {/* Review */}
                <div className="mt-6">
                    <label
                        htmlFor="trip-review"
                        className="mb-2 block text-sm font-semibold text-gray-800"
                    >
                        Your review
                    </label>

                    <textarea
                        id="trip-review"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        maxLength={1000}
                        rows={5}
                        placeholder="Tell other travelers about your experience..."
                        className="w-full resize-none rounded-2xl border border-gray-200 p-4 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                    />

                    <div className="mt-1 text-right text-xs text-gray-400">
                        {review.length}/1000
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Submit */}
                <button
                    onClick={submitReview}
                    disabled={loading || rating === 0}
                    className="mt-5 w-full rounded-2xl bg-sky-600 py-3.5 text-sm font-bold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? 'Submitting...' : 'Submit Review'}
                </button>

                <p className="mt-3 text-center text-xs text-gray-400">
                    Only travelers who completed this trip can submit a review.
                </p>
            </div>
        </div>
    );
};