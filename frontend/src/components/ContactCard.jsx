import { Link } from 'react-router-dom';

const ContactCard = ({ contact, onDelete }) => {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/85">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-heading text-xl text-slate-800 dark:text-slate-100">{contact.name}</h3>
          <p className="mt-1 break-all text-sm text-slate-500 dark:text-slate-400">{contact.email}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{contact.phone}</p>
          {contact.address ? <p className="mt-1 break-words text-sm text-slate-500 dark:text-slate-400">{contact.address}</p> : null}
        </div>

        <div className="flex w-full gap-2 sm:w-auto sm:flex-col">
          <Link
            to={`/edit-contact/${contact._id}`}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-center text-sm font-semibold text-slate-700 transition hover:border-ember hover:text-ember dark:border-slate-700 dark:text-slate-200 sm:flex-none"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(contact._id)}
            className="flex-1 rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-rose-700 sm:flex-none"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default ContactCard;
