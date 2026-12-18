'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { ApplyNowFormData } from '@/types/templates.types';

interface ApplyNowFormProps {
  data?: ApplyNowFormData;
  selectedRole?: string;
}

export function ApplyNowForm({ data, selectedRole }: ApplyNowFormProps) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roleOverride, setRoleOverride] = useState<string | null>(null);
  const [experience, setExperience] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!data) return null;

  const role = roleOverride ?? selectedRole ?? data.roles[0] ?? '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError(data.errorMessage);
      return;
    }
    setError('');
    router.push('/thank-you');
  };

  return (
    <section id="apply-now" className="w-full bg-bg-soft border-t border-border py-8 lg:py-12 overflow-hidden">
      <div className="max-w-[960px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white border border-border p-6 sm:p-10 shadow-2xl"
        >
          <div className="mb-7">
            <span className="inline-block rounded-full bg-primary/15 border border-primary/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary-deep">
              {data.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-heading">
              {data.titleWhite} <span className="text-primary">{data.titleAccent}</span>
            </h2>
            <p className="mt-2 text-sm text-text">{data.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apply-name" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                  {data.nameLabel}
                </label>
                <input
                  id="apply-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={data.namePlaceholder}
                  className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading placeholder-text-muted px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="apply-email" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                  {data.emailLabel}
                </label>
                <input
                  id="apply-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.emailPlaceholder}
                  className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading placeholder-text-muted px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apply-phone" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                  {data.phoneLabel}
                </label>
                <input
                  id="apply-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={data.phonePlaceholder}
                  className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading placeholder-text-muted px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="apply-role" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                  {data.roleLabel}
                </label>
                <select
                  id="apply-role"
                  value={role}
                  onChange={(e) => setRoleOverride(e.target.value)}
                  className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading px-4 py-3 text-sm outline-none transition-colors"
                >
                  {data.roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apply-exp" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                  {data.experienceLabel}
                </label>
                <input
                  id="apply-exp"
                  type="text"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder={data.experiencePlaceholder}
                  className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading placeholder-text-muted px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="apply-resume" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                  {data.resumeLabel}
                </label>
                <input
                  id="apply-resume"
                  type="url"
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  placeholder={data.resumePlaceholder}
                  className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading placeholder-text-muted px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="apply-message" className="block text-xs font-bold uppercase tracking-wider text-heading mb-2">
                {data.messageLabel}
              </label>
              <textarea
                id="apply-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={data.messagePlaceholder}
                className="w-full rounded-xl bg-bg-soft border border-border focus:border-primary text-heading placeholder-text-muted px-4 py-3 text-sm outline-none transition-colors"
              />
            </div>

            {error && <p className="text-xs font-semibold text-danger">{error}</p>}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-heading px-8 py-3.5 text-xs font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(81,163,25,0.3)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>{data.submitLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
