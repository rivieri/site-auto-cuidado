import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AuthModal from './components/AuthModal';
import CheckoutModal from './components/CheckoutModal';
import { products } from './data/products';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onAuthClick={() => setIsAuthModalOpen(true)}
          />
          
          <Hero />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <CategoryFilter 
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedCategory === 'all' ? 'Todos os Produtos' : `Categoria: ${selectedCategory}`}
              </h2>
              <p className="text-gray-600">
                {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  Nenhum produto encontrado para "{searchQuery}"
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-4 text-rose-600 hover:text-rose-700 font-medium"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </main>
          
          <footer className="bg-gray-800 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Auto Cuidado</h3>
                  <p className="text-gray-300">
                    Sua loja especializada em produtos para cuidados com a pele.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Atendimento</h4>
                  <div className="space-y-2 text-gray-300">
                    <p>Segunda a Sexta: 8h às 18h</p>
                    <p>Sábado: 8h às 14h</p>
                    <p>Domingo: Fechado</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Contato</h4>
                  <div className="space-y-2 text-gray-300">
                    <p>📞 (11) 99999-9999</p>
                    <p>📧 contato@autocuidado.com.br</p>
                    <p>📍 São Paulo, SP</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Redes Sociais</h4>
                  <div className="space-y-2 text-gray-300">
                    <p>Instagram: @autocuidado</p>
                    <p>Facebook: Auto Cuidado</p>
                    <p>WhatsApp: (11) 99999-9999</p>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
                <p>&copy; 2025 Auto Cuidado. Todos os direitos reservados.</p>
              </div>
            </div>
          </footer>
          
          <Cart 
            onCheckout={() => setIsCheckoutModalOpen(true)}
            onAuthClick={() => setIsAuthModalOpen(true)}
          />
          
          <AuthModal 
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
          />
          
          <CheckoutModal 
            isOpen={isCheckoutModalOpen}
            onClose={() => setIsCheckoutModalOpen(false)}
          />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;