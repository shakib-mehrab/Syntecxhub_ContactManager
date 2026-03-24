import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import ContactForm from '../components/ContactForm';
import Loader from '../components/Loader';

const ContactFormPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEdit) {
      setInitialValues({ name: '', email: '', phone: '', address: '' });
      return;
    }

    const loadContact = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/contacts/${id}`);
        setInitialValues(data.contact);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load contact');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    loadContact();
  }, [id, isEdit, navigate]);

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true);
      if (isEdit) {
        await api.put(`/contacts/${id}`, payload);
        toast.success('Contact updated');
      } else {
        await api.post('/contacts', payload);
        toast.success('Contact created');
      }
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-8 sm:py-10">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-heading text-2xl text-slate-900 dark:text-white sm:text-3xl">
          {isEdit ? 'Edit contact' : 'Add new contact'}
        </h1>
        <Link to="/dashboard" className="text-sm font-semibold text-ember hover:underline">
          Back to dashboard
        </Link>
      </div>

      {loading || !initialValues ? (
        <Loader label="Preparing form" />
      ) : (
        <ContactForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitLabel={isEdit ? 'Update Contact' : 'Create Contact'}
          submitting={submitting}
        />
      )}
    </section>
  );
};

export default ContactFormPage;
