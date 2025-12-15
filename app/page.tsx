export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <main className="max-w-md text-center">
        <h1 className="text-2xl font-semibold mb-4">
          Link Shortener Shutdown
        </h1>
        <p className="text-zinc-600 mb-6">
          Unfortunately, I had to shut down this link shortener due to misuse.
          Sorry for any inconvenience.
        </p>
        <a
          href="https://x.com/jonba_"
          className="text-blue-600 hover:underline"
        >
          @jonba_
        </a>
      </main>
    </div>
  );
}
