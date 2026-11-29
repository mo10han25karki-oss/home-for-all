import { TooltipProvider } from "@/components/ui/tooltip"
import { ScrollToTop } from "@/routes/scroll-to-top"
import { AppRoutes } from "@/routes/app-routes"

function App() {
  return (
    <TooltipProvider>
      <ScrollToTop />
      <AppRoutes />
    </TooltipProvider>
  )
}

export default App
