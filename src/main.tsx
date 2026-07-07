import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router";
import AllRoutes from "./AllRoutes"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import NiceModal from '@ebay/nice-modal-react';
import { Toaster } from "react-hot-toast"

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <NiceModal.Provider>
        <BrowserRouter>
          <Toaster
            position="top-center"
            reverseOrder={false}
          />
          <AllRoutes />
        </BrowserRouter>
      </NiceModal.Provider>
    </QueryClientProvider>
  </StrictMode>
)
