"use client";

export default function Error({
  error,
}: {
  error: Error;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8">
        <h2 className="text-2xl font-bold text-red-300">
          Something went wrong
        </h2>

        <p className="mt-4 text-zinc-300">
          {error.message}
        </p>
      </div>
    </main>
  );
}