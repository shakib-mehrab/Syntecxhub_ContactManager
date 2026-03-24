import { useMemo, useState } from 'react';

const blank = {
  name: '',
  email: '',
  phone: '',
  address: ''
};

const ContactForm = ({ initialValues = blank, onSubmit, submitLabel, submitting }) => {
  const [form, setForm] = useState({ ...blank, ...initialValues });

  const isValid = useMemo(() => {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    return form.name.trim().length >= 2 && emailOk && form.phone.trim().length >= 6;
  }, [form]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid || submitting) {
      return;
    }
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Alex Johnson"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none ring-ember/35 transition focus:ring dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="alex@mail.com"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none ring-ember/35 transition focus:ring dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          required
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+1 202-555-0189"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none ring-ember/35 transition focus:ring dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          required
        />
      </div>

      <div>
        <label htmlFor="address" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Address (optional)
        </label>
        <textarea
          id="address"
          name="address"
          rows={3}
          value={form.address}
          onChange={handleChange}
          placeholder="City, street, building"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none ring-ember/35 transition focus:ring dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <button
        type="submit"
        disabled={!isValid || submitting}
        className="w-full rounded-lg bg-ember px-4 py-2.5 font-semibold text-white shadow-glow transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

export default ContactForm;
