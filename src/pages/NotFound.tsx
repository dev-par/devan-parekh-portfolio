const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center px-6">
    <div>
      <h1 className="text-7xl font-bold tracking-tight">404</h1>
      <p className="mt-2 text-2xl text-secondary">Page not found</p>
      <a
        href="/"
        className="mt-6 inline-block text-xl text-tertiary underline decoration-dotted underline-offset-4 transition-colors duration-150 hover:text-secondary"
      >
        Back home
      </a>
    </div>
  </div>
);

export default NotFound;
