import ProductList from '@/components/ProductList';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Product Management</h1>
          <p className="text-gray-600">Manage your products with ease</p>
        </header>
        
        <main>
          <ProductList />
        </main>
      </div>
    </div>
  );
}
