export const NotFound = () => (
  <main className="flex min-h-screen items-center justify-center px-4">
    <div className="glass max-w-md p-8 text-center">
      <p className="text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">The page you requested does not exist.</p>
      <a href="/" className="cosmic-button mt-6 inline-block">Back home</a>
    </div>
  </main>
);