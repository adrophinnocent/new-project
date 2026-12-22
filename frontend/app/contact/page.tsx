'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '@/lib/api';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, MessageSquare, User } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setServerError(null);
      await api.sendContact(data);
      setIsSubmitted(true);
      reset();
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="space-y-3">
        <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Get In Touch</span>
        <h1 className="text-4xl font-black text-white">Contact Us — Twina Safaris</h1>
        <p className="text-sm text-stone-400 max-w-2xl">
          Tell us your travel dates, preferred parks and budget so we can prepare a clear itinerary for your African adventure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact Info */}
        <div className="space-y-6 bg-stone-900 border border-stone-800 p-6 rounded-2xl h-fit">
          <h3 className="text-xl font-bold text-white border-b border-stone-800 pb-3">Twina Safaris Head Office</h3>

          <div className="space-y-4 text-sm text-stone-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Office Location</strong>
                <span>Moshi & Arusha, Tanzania</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Phone / WhatsApp</strong>
                <a href="tel:+255795482197" className="hover:text-amber-400 transition-colors">+255 795 482 197</a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white">Email Address</strong>
                <a href="mailto:twinasafaris@gmail.com" className="hover:text-amber-400 transition-colors">twinasafaris@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-stone-900 border border-stone-800 p-8 rounded-2xl shadow-xl space-y-6">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-white">Message Sent Successfully!</h3>
              <p className="text-stone-300 text-sm max-w-md mx-auto">
                Thank you for contacting Twina Safaris. We will review your message and reply via email as soon as possible.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-amber-500 text-stone-950 font-bold px-6 py-2 rounded-xl hover:bg-amber-400 text-sm"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {serverError && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-xs">
                  {serverError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-amber-500" /> Full Name *
                  </label>
                  <input
                    {...register('name')}
                    placeholder="Jambo! Enter your name"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                  {errors.name && <span className="text-red-400 text-[11px]">{errors.name.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-amber-500" /> Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="email@example.com"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                  {errors.email && <span className="text-red-400 text-[11px]">{errors.email.message}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-amber-500" /> Phone Number (WhatsApp recommended)
                  </label>
                  <input
                    {...register('phone')}
                    placeholder="+1 234 567 890"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Subject</label>
                  <select
                    {...register('subject')}
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="safari">Safari Booking</option>
                    <option value="zanzibar">Zanzibar Tour</option>
                    <option value="kilimanjaro">Kilimanjaro Trekking</option>
                    <option value="custom">Custom Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-500" /> Your Message *
                </label>
                <textarea
                  {...register('message')}
                  rows={5}
                  placeholder="Tell us about your dream trip..."
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                />
                {errors.message && <span className="text-red-400 text-[11px]">{errors.message.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-bold py-3.5 rounded-xl hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
