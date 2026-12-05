import { useCallback } from "react"
import { useLocation, useNavigate } from "react-router-dom"

export function useLink() {
  const navigate = useNavigate()

	const isExternalURL = useCallback((url: string, baseOrigin = "http://localhost") => {
		try {
			const currentOrigin = typeof window !== "undefined" ? window.location.origin : baseOrigin
			const parsed = new URL(url, currentOrigin)

			if (parsed.protocol === "mailto:" || parsed.protocol === "tel:") {
				return true
			}

			if (!["http:", "https:"].includes(parsed.protocol)) {
				return false
			}

			return parsed.origin !== currentOrigin
		} catch {
			return false
		}
	}, [])

  const navigateTo = useCallback((url: string) => {
    if(isExternalURL(url))
			window.open(url, "_blank", "noopener,noreferrer")
		else
			navigate(url)
  }, [navigate])

  return { navigateTo }
}