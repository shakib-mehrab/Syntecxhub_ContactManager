const Loader = ({ label = 'Loading...' }) => {
  return (
    <div className="flex min-h-[220px] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-ember/25 border-t-ember" />
        <p className="mt-3 text-sm font-semibold tracking-wide text-slate-500">{label}</p>
      </div>
    </div>
  );
};

export default Loader;
