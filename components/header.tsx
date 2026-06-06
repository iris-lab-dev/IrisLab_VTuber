import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between px-6 md:px-8 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="size-6 bg-primary flex items-center justify-center rounded-sm">
            <span className="font-mono font-bold text-primary-foreground text-xs">N</span>
          </div>
          <span className="text-white font-medium tracking-tight text-sm">NexusDev</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            href="#" 
            className="text-xs text-muted-foreground hover:text-white transition-colors uppercase tracking-widest font-mono"
          >
            Docs
          </Link>
          <Link 
            href="#" 
            className="text-xs text-muted-foreground hover:text-white transition-colors uppercase tracking-widest font-mono"
          >
            Pricing
          </Link>
          <Link 
            href="#" 
            className="text-xs text-muted-foreground hover:text-white transition-colors uppercase tracking-widest font-mono"
          >
            Changelog
          </Link>
        </nav>
        
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            className="hidden md:flex h-8 px-4 border-border bg-surface hover:bg-surface-highlight text-white text-xs font-medium"
          >
            Login
          </Button>
          <Button 
            className="h-8 px-4 bg-white text-black hover:bg-gray-200 text-xs font-medium"
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}
