import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import ContactCard from '../components/ContactCard';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';

const DashboardPage = () => {
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1, limit: 8 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setDebouncedSearch(searchTerm.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/contacts', {
        params: {
          search: debouncedSearch,
          page,
          limit: 8
        }
      });
      setContacts(data.contacts || []);
      setPagination(data.pagination || { total: 0, page: 1, totalPages: 1, limit: 8 });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, debouncedSearch]);

  const handleDelete = async (contactId) => {
    try {
      await api.delete(`/contacts/${contactId}`);
      toast.success('Contact deleted');
      fetchContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const heading = useMemo(() => {
    if (debouncedSearch) {
      return `Results for "${debouncedSearch}"`;
    }
    return 'Your contact network';
  }, [debouncedSearch]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-gradient-to-r from-orange-100 via-amber-50 to-emerald-100 p-4 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-ember">Dashboard</p>
          <h1 className="mt-1 break-words font-heading text-2xl text-slate-900 dark:text-slate-100 sm:text-3xl">{heading}</h1>
        </div>

        <div className="flex flex-col gap-2 sm:w-[340px]">
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search name, email, or phone"
            className="w-full rounded-xl border border-slate-300 bg-white/90 px-3 py-2 outline-none ring-ember/35 transition focus:ring dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <Link
            to="/add-contact"
            className="inline-flex items-center justify-center rounded-xl bg-ember px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-orange-600"
          >
            Add Contact
          </Link>
        </div>
      </div>

      {loading ? <Loader label="Loading contacts" /> : null}

      {!loading && contacts.length === 0 ? (
        <EmptyState
          title="No contacts found"
          subtitle={debouncedSearch ? 'Try another search term.' : 'Add your first contact to get started.'}
        />
      ) : null}

      {!loading && contacts.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact) => (
            <ContactCard key={contact._id} contact={contact} onDelete={handleDelete} />
          ))}
        </div>
      ) : null}

      {!loading && pagination.totalPages > 1 ? (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={page <= 1}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold disabled:opacity-50 dark:border-slate-700"
          >
            Prev
          </button>
          <p className="px-2 text-sm text-slate-600 dark:text-slate-300">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(pagination.totalPages, prev + 1))}
            disabled={page >= pagination.totalPages}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold disabled:opacity-50 dark:border-slate-700"
          >
            Next
          </button>
        </div>
      ) : null}
    </section>
  );
};

export default DashboardPage;
