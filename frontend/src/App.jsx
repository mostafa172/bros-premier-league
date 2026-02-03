import { Toaster } from 'react-hot-toast';
import Tabs from './components/Tabs';
import Fixtures from './components/Fixtures';
import Table from './components/Table';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Toast Notifications */}
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 sm:py-6 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-center">⚽ Bros Premier League</h1>
          <p className="text-center text-blue-100 mt-1 text-xs sm:text-sm">EA FC Tournament</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto w-full flex-1">
        <Tabs>
          <Fixtures />
          <Table />
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-xs sm:text-sm py-4 sm:py-6 mt-8">
        <p>Bros Premier League © 2026</p>
      </footer>
    </div>
  );
}

export default App;
