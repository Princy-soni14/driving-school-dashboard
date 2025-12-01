import { useState } from 'react';
import { Home, UserPlus, Users, DollarSign, Menu, X } from 'lucide-react';

import { HomePage } from './HomePage';
import { RegisterCustomer } from './RegisterCustomer';
import { CustomersList } from './CustomersList';
import { PaymentsPage } from './PaymentsPage';

type Page = 'home' | 'register' | 'customers' | 'payments';

export function Dashboard() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const nav = [
    { id: 'home' as Page, icon: Home, label: 'Home' },
    { id: 'register' as Page, icon: UserPlus, label: 'Register Customer' },
    { id: 'customers' as Page, icon: Users, label: 'Customers List' },
    { id: 'payments' as Page, icon: DollarSign, label: 'Payments' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* MOBILE TOP BAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-md z-40 px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Elite Driving Academy</h1>
        <button className="p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 z-30 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-40 transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-900">Elite Driving Academy</h1>
          <p className="text-gray-600 text-sm mt-1">Dashboard Panel</p>
        </div>

        <nav className="p-4 space-y-2">
          {nav.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                  currentPage === item.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="lg:ml-64 pt-16 lg:pt-0">
        <div className="p-6 lg:p-8">
          {currentPage === 'home' && <HomePage goTo={setCurrentPage} />}
          {currentPage === 'register' && (
            <RegisterCustomer onSuccess={() => setCurrentPage('customers')} />
          )}
          {currentPage === 'customers' && <CustomersList />}
          {currentPage === 'payments' && <PaymentsPage />}
        </div>
      </main>
    </div>
  );
}
