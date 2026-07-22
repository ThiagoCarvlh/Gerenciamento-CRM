import { createBrowserRouter } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { ROUTES } from '@/shared/constants/routes'

// Lazy-loaded pages for code splitting
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { ClientsListPage } from '@/features/clients/pages/ClientsListPage'
import { ClientDetailPage } from '@/features/clients/pages/ClientDetailPage'
import { CommunicationPage } from '@/features/communication/pages/CommunicationPage'
import { FinancialListPage } from '@/features/financial/pages/FinancialListPage'
import { FinancialDetailPage } from '@/features/financial/pages/FinancialDetailPage'
import { DesignSystemPage } from '@/showcase/DesignSystemPage'

export const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [
      { path: ROUTES.DASHBOARD,        element: <DashboardPage /> },
      { path: ROUTES.CLIENTS,          element: <ClientsListPage /> },
      { path: ROUTES.CLIENT_DETAIL,    element: <ClientDetailPage /> },
      { path: ROUTES.COMMUNICATION,    element: <CommunicationPage /> },
      { path: ROUTES.FINANCIAL,        element: <FinancialListPage /> },
      { path: ROUTES.FINANCIAL_DETAIL, element: <FinancialDetailPage /> },
    ],
  },
  {
    path: ROUTES.DESIGN_SYSTEM,
    element: <DesignSystemPage />,
  },
])
