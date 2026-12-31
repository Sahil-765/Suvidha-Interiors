export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-10 w-64 animate-pulse bg-linen" />
      <div className="mt-6 flex gap-2 border-b border-hairline pb-4">
        <div className="h-11 w-28 animate-pulse bg-linen" />
        <div className="h-11 w-28 animate-pulse bg-linen" />
        <div className="h-11 w-28 animate-pulse bg-linen" />
      </div>
      <div className="mt-6 h-64 w-full animate-pulse border border-hairline bg-linen/60" />
    </div>
  );
}
