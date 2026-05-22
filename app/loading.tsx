const Loading = () => {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-brand-gray border-t-brand-dark"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
};

export default Loading;
