import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Páginas Amarillas Web Occidente</h3>
            <p className="text-gray-300 text-sm">
              Tu directorio completo de eventos y cupones en San Ramón, Palmares y Naranjo.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="flex space-x-4 text-sm">
              <li><a href="/" className="text-gray-300 hover:text-white">Inicio</a></li>
              <li><a href="/busqueda" className="text-gray-300 hover:text-white">Búsqueda</a></li>
              <li><a href="/municipalidad/1" className="text-gray-300 hover:text-white">San Ramón</a></li>
              <li><a href="/municipalidad/2" className="text-gray-300 hover:text-white">Palmares</a></li>
              <li><a href="/municipalidad/3" className="text-gray-300 hover:text-white">Naranjo</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <p className="text-gray-300 text-sm">
              Correo: info@paginasamarillasoccidente.com<br />
              Teléfono: (506) 2445-0000
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Páginas Amarillas Web Occidente. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
