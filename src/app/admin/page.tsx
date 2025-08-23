import { getServerSession } from "next-auth/next"
import { redirect } from "next/navigation"
import AdminPanel from '@/components/AdminPanel'

export default async function AdminPage() {
  const session = await getServerSession()

  if (!session) {
    redirect("/login")
  }

  return <AdminPanel />
}
