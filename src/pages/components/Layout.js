export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 p-4 shadow-lg">
        <h1 className="text-xl font-bold">Crypto Dashboard</h1>
      </nav>
      <main className="p-6">{children}</main>
    </div>
  );
}
