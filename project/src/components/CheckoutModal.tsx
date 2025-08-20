import React, { useState } from 'react';
import { X, CreditCard, Smartphone, FileText, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { PaymentMethod } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
    installments: '1'
  });

  if (!isOpen) return null;

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 99 ? 0 : 15.90;
  const total = subtotal + shipping;

  const handlePayment = async () => {
    setLoading(true);
    
    // Simular processamento do pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setOrderConfirmed(true);
    setLoading(false);
    
    // Limpar carrinho após 3 segundos
    setTimeout(() => {
      clearCart();
      onClose();
      setStep(1);
      setOrderConfirmed(false);
    }, 3000);
  };

  if (orderConfirmed) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Pedido Confirmado!</h2>
            <p className="text-gray-600 mb-4">
              Seu pedido foi processado com sucesso. Você receberá um e-mail de confirmação em breve.
            </p>
            <p className="text-sm text-gray-500">
              Redirecionando...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
        
        <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">
              Finalizar Compra
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-6">
            {step === 1 && (
              <>
                {/* Resumo do Pedido */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Resumo do Pedido</h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-12 h-12 object-cover rounded-md"
                          />
                          <div>
                            <p className="font-medium text-sm">{item.product.name}</p>
                            <p className="text-gray-500 text-xs">Qtd: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="font-medium">
                          R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4 mt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Frete:</span>
                      <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                        {shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                    </div>
                  </div>
                </div>

                {/* Dados de Entrega */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Dados de Entrega</h3>
                  {user && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-600">
                        {user.address.street}, {user.address.number}
                        {user.address.complement && `, ${user.address.complement}`}
                      </p>
                      <p className="text-sm text-gray-600">
                        {user.address.neighborhood} - {user.address.city}, {user.address.state}
                      </p>
                      <p className="text-sm text-gray-600">CEP: {user.address.zipCode}</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-rose-600 text-white py-3 rounded-lg font-medium hover:bg-rose-700 transition-colors"
                >
                  Continuar para Pagamento
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="font-semibold text-gray-800 mb-4">Forma de Pagamento</h3>
                
                {/* Métodos de Pagamento */}
                <div className="space-y-3 mb-6">
                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      paymentMethod === 'pix' ? 'border-rose-500 bg-rose-50' : 'border-gray-300'
                    }`}
                    onClick={() => setPaymentMethod('pix')}
                  >
                    <div className="flex items-center space-x-3">
                      <Smartphone className="h-6 w-6 text-purple-600" />
                      <div>
                        <p className="font-medium">PIX</p>
                        <p className="text-sm text-gray-600">Aprovação instantânea • 5% de desconto</p>
                        <p className="text-lg font-bold text-green-600">
                          R$ {(total * 0.95).toFixed(2).replace('.', ',')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      paymentMethod === 'credit' ? 'border-rose-500 bg-rose-50' : 'border-gray-300'
                    }`}
                    onClick={() => setPaymentMethod('credit')}
                  >
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-6 w-6 text-blue-600" />
                      <div>
                        <p className="font-medium">Cartão de Crédito</p>
                        <p className="text-sm text-gray-600">Em até 12x sem juros</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      paymentMethod === 'debit' ? 'border-rose-500 bg-rose-50' : 'border-gray-300'
                    }`}
                    onClick={() => setPaymentMethod('debit')}
                  >
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-6 w-6 text-green-600" />
                      <div>
                        <p className="font-medium">Cartão de Débito</p>
                        <p className="text-sm text-gray-600">Aprovação na hora</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      paymentMethod === 'boleto' ? 'border-rose-500 bg-rose-50' : 'border-gray-300'
                    }`}
                    onClick={() => setPaymentMethod('boleto')}
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="h-6 w-6 text-orange-600" />
                      <div>
                        <p className="font-medium">Boleto Bancário</p>
                        <p className="text-sm text-gray-600">Vencimento em 3 dias úteis</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Formulário do Cartão */}
                {(paymentMethod === 'credit' || paymentMethod === 'debit') && (
                  <div className="space-y-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Número do Cartão
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                        placeholder="0000 0000 0000 0000"
                        value={cardData.number}
                        onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nome no Cartão
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                        placeholder="Nome como está no cartão"
                        value={cardData.name}
                        onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Validade
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                          placeholder="MM/AA"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          CVV
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                          placeholder="123"
                          value={cardData.cvv}
                          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                        />
                      </div>
                    </div>

                    {paymentMethod === 'credit' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Parcelas
                        </label>
                        <select
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                          value={cardData.installments}
                          onChange={(e) => setCardData({ ...cardData, installments: e.target.value })}
                        >
                          <option value="1">1x de R$ {total.toFixed(2).replace('.', ',')}</option>
                          <option value="2">2x de R$ {(total / 2).toFixed(2).replace('.', ',')}</option>
                          <option value="3">3x de R$ {(total / 3).toFixed(2).replace('.', ',')}</option>
                          <option value="6">6x de R$ {(total / 6).toFixed(2).replace('.', ',')}</option>
                          <option value="12">12x de R$ {(total / 12).toFixed(2).replace('.', ',')}</option>
                        </select>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handlePayment}
                    disabled={loading}
                    className="flex-1 bg-rose-600 text-white py-3 rounded-lg font-medium hover:bg-rose-700 transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Processando...' : 'Finalizar Compra'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;