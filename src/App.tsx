import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Portfolio from './Portfolio';
import { useConfig } from './hooks/useConfig';

// Visitors never open /admin, so its code is fetched only when someone does.
const Admin = lazy(() => import('./components/Admin').then((m) => ({ default: m.Admin })));

function Loading() {
  return (
    <div className="h-screen bg-[#F8F9FA] flex items-center justify-center text-[#45474D] font-sans text-sm tracking-widest uppercase">
      Initializing System...
    </div>
  );
}

export default function App() {
  const config = useConfig();

  if (!config) {
    return <Loading />;
  }

  return (
    <Routes>
      <Route path="/" element={<Portfolio config={config} />} />
      <Route
        path="/admin"
        element={
          <Suspense fallback={<Loading />}>
            <Admin config={config} />
          </Suspense>
        }
      />
    </Routes>
  );
}
