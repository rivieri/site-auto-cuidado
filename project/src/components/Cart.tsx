import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface CartProps {
  onCheckout: () => void;
  onAuthClick: () => void;
}

const Cart: React.FC<CartProps> = ({ onCheckout, onAuthClick }) => {
  const { items, removeFromCart, updateQuantity, closeCart, getTotalPrice, isOpen } = useCart();
  const { user } = useAuth();

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (!user) {
      onAuthClick();
      return;
    }
    onCheckout();
    closeCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeCart} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-800">
              Carrinho ({items.length})
            </h2>
            <button
              onClick={closeCart}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">Seu carrinho está vazio</p>
                <button
                  onClick={closeCart}
                  className="bg-rose-600 text-white px-6 py-2 rounded-full hover:bg-rose-700 transition-colors"
                >
                  Continuar Comprando
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800 text-sm">
                        {item.product.name}
                      </h3>
                      <p className="text-gray-600 text-xs mb-2">{item.product.brand}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-rose-600">
                          R$ {item.product.price.toFixed(2).replace('.', ',')}
                        </span>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t p-6 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold text-gray-800">Total:</span>
                <span className="text-2xl font-bold text-rose-600">
                  R$ {getTotalPrice().toFixed(2).replace('.', ',')}
                </span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-rose-600 text-white py-3 rounded-full font-medium hover:bg-rose-700 transition-colors"
              >
                {user ? 'Finalizar Compra' : 'Entrar para Finalizar'}
              </button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Frete grátis acima de R$ 99,00
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;