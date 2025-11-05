import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useNavigationStore } from '@/store/navigationStore'

export const useActiveRoute = () => {
  const location = useLocation()
  const setActiveRoute = useNavigationStore((state) => state.setActiveRoute)

  useEffect(() => {
    setActiveRoute(location.pathname)
  }, [location.pathname, setActiveRoute])

  return location.pathname
}