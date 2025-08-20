import React from 'react';
import { Sparkles, Shield, Truck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Cuidados que Transformam
            <span className="block text-rose-600">Sua Pele</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Descubra a melhor seleção de produtos para cuidados com a pele. 
            Qualidade premium, resultados comprovados e entrega rápida para sua casa.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-rose-600 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-rose-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Ver Produtos
            </button>
            <button className="border-2 border-rose-600 text-rose-600 px-8 py-4 rounded-full font-medium text-lg hover:bg-rose-600 hover:text-white transition-colors">
              Consulta Gratuita
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-rose-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Produtos Premium</h3>
              <p className="text-gray-600">Seleção criteriosa das melhores marcas do mercado</p>
            </div>
            
            <div className="text-center">
              <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-rose-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Qualidade Garantida</h3>
              <p className="text-gray-600">Todos os produtos são testados e aprovados por dermatologistas</p>
            </div>
            
            <div className="text-center">
              <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-rose-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Entrega Rápida</h3>
              <p className="text-gray-600">Frete grátis acima de R$ 99 e entrega em todo o Brasil</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;