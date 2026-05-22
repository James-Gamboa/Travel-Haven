import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-3xl">Page not found</h2>
      <p>The destination or hotel you are looking for does not exist.</p>
      <Link
        href="/"
        className="rounded-[10px] border-[3px] border-brand-dark px-6 py-2 hover:bg-brand-dark hover:text-white"
        prefetch
      >
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
