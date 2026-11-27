export default function Loading() {
  return (
    <div className="container-page py-16" aria-busy="true">
      <div className="h-8 w-1/3 animate-pulse rounded-full bg-cream" />
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-[24rem] animate-pulse rounded-3xl bg-cream" />
        ))}
      </div>
    </div>
  );
}