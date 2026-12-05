import { getGoogleWalletLink } from "@/api/getGoogleWalletLink"
import { useMutation } from "@tanstack/react-query"

// Asked on a tap, so a mutation. It changes no data in the app, so nothing to refresh.
export const useGetGoogleWalletLink = () => {
  const mutation = useMutation({ mutationFn: getGoogleWalletLink })

  return { getGoogleWalletLink: mutation.mutate, ...mutation }
}
