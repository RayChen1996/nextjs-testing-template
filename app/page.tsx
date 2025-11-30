import ProductList from "./components/ProductList";

export default function Home() {
  return (
    <main className="flex min-h-screen justify-center bg-zinc-50 px-4 py-12 font-sans dark:bg-black sm:px-8">
      <div className="w-full max-w-6xl space-y-8">
        <header className="space-y-4 rounded-xl bg-gradient-to-br from-amber-50 via-white to-zinc-50 p-8 text-zinc-900 shadow-sm ring-1 ring-zinc-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-black dark:text-zinc-100 dark:ring-zinc-800">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">Demo</p>
          <h1 className="text-3xl font-bold">Hexschool Products</h1>
          <p className="max-w-3xl text-lg text-zinc-700 dark:text-zinc-300">
            A simple product gallery powered by the Hexschool REST API. This page fetches
            the list of products from the <code>products/all</code> endpoint and renders
            it with a minimal card layout so you can practice unit testing around data
            fetching and rendering.
          </p>
        </header>

        <ProductList />
      </div>
    </main>
  );
}
