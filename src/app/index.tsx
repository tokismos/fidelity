import { LoadingView } from "@/components/LoadingView"
import { useAuth } from "@/hooks/useAuth"
import { supabase } from "@/utils/supabase"
import { Redirect, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"

// TEMP-VERIFY: this whole file is a temporary copy used to switch test accounts from a link. It is restored after the check.
export default function Index() {
  const { session, isLoading, isAdmin } = useAuth()
  const { as } = useLocalSearchParams<{ as?: string }>()
  const [switching, setSwitching] = useState(!!as)

  useEffect(() => {
    if (!__DEV__ || !as) return
    const run = async () => {
      await supabase.auth.signOut()
      await supabase.auth.signInWithPassword({ email: `${as}@test.com`, password: "password123" })
      setSwitching(false)
    }
    run()
  }, [as])

  if (isLoading || switching) return <LoadingView />
  if (!session) return <Redirect href="/sign-in" />

  return <Redirect href={isAdmin ? "/admin/home" : "/user/home"} />
}
