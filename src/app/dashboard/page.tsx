import { AppHeader } from "@/components/shared/header"
import { CustomerTable } from "./components/customer-table"
import AuthWrapper from "@/components/auth-wrapper"

export default function DashboardPage() {
  return (
    <AuthWrapper allowedRoles={['admin', 'developer']}>
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex-1 p-4 md:p-8 lg:p-10">
          <div className="container mx-auto">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground mb-8">Manage customers, view attendance, and update details.</p>
            <CustomerTable />
          </div>
        </main>
      </div>
    </AuthWrapper>
  )
}
