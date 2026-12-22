'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '@/lib/api';
import { X, Send, CheckCircle2, Loader2, Calendar, User, Mail, Phone, MessageSquare } from 'lucide-react';

const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  tour_id: z.number().optional(),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourTitle?: string;
  tourId?: number;
}

export default function InquiryModal({ isOpen, onClose, tourTitle, tourId }: InquiryModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      tour_id: tourId,
      message: tourTitle ? `Hello, I am interested in booking or asking details about: ${tourTitle}.` : '',
    },
  });

  if (!isOpen) return null;

  const onSubmit = async (data: InquiryFormData) => {
    try {
      setServerError(null);
      await api.sendInquiry(data);
      setIsSubmitted(true);
      reset();
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-stone-900 border border-amber-600/40 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-white rounded-full bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-white">Inquiry Sent Successfully!</h3>
            <p className="text-stone-300 text-sm">
              Thank you for contacting Twina Safaris. One of our Tanzania travel specialists will reply to your request shortly via email.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="mt-4 bg-amber-500 text-stone-950 font-bold px-6 py-2.5 rounded-xl hover:bg-amber-400 transition-colors"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6 border-b border-stone-800 pb-4">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest font-mono">Tailor-Made Expedition</span>
              <h3 className="text-xl font-bold text-white mt-1">
                {tourTitle ? `Inquire About: ${tourTitle}` : 'Custom Safari Inquiry'}
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Fill in your contact details below and our team will prepare a personalized itinerary & quote.
              </p>
            </div>

            {serverError && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-xs mb-4">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-amber-500" /> Full Name *
                </label>
                <input
                  {...register('name')}
                  placeholder="John Doe"
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                />
                {errors.name && <span className="text-red-400 text-[11px] mt-1">{errors.name.message}</span>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-amber-500" /> Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                  {errors.email && <span className="text-red-400 text-[11px] mt-1">{errors.email.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-amber-500" /> Phone / WhatsApp
                  </label>
                  <input
                    {...register('phone')}
                    placeholder="+1 234 567 890"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-500" /> Message / Special Requests *
                </label>
                <textarea
                  {...register('message')}
                  rows={4}
                  placeholder="Tell us your travel dates, group size, budget, or preferred parks..."
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                />
                {errors.message && <span className="text-red-400 text-[11px] mt-1">{errors.message.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-bold py-3 rounded-xl hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg text-sm mt-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Safari Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
