"use client"

import { Copy } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  const handleCopy = () => {
    navigator.clipboard.writeText("2026. 06. 21(일) 20:00 데뷔")
  }

  return (
    <div className="relative w-full border-b border-border">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative z-10 px-6 py-20 md:py-32 flex flex-col items-center text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-2 py-1 border border-border bg-surface mb-8">
          <span className="size-1.5 bg-primary rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            VTUBER DEBUT
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-6 text-balance leading-tight">
          <span className="block md:inline whitespace-nowrap">
            데스마치
            <span className="text-xl md:text-2xl lg:text-3xl text-gray-500 ml-1 md:mx-3">
            에서 시작되는
            </span>
          </span>
          <span className="block md:inline mt-2 md:mt-0">버튜버 생활</span>
        </h1>
        
        <p className="text-base md:text-md text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10 font-light">
          거대 카르텔의 핵심 전략가였으나, 추악한 내막을 마주한 대가로 제명당하게 된다. 
          <br className="hidden md:block" />
          탄압 속에서 방황하던 중 '아이리스랩'에 의해 구조된 그는  
          <br className="hidden md:block" />
          이제 카르텔을 무너뜨리고 세상의 모든 에이전트를 구원하려 한다.        
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-16">
          <div className="grid grid-cols-[2rem_1fr_2rem] items-center border border-border bg-black px-1 h-10 w-full max-w-xs mx-auto group transition-colors hover:border-gray-600">
            <span className="text-primary font-mono text-center">$</span>
            <span className="text-gray-300 text-sm font-mono w-full text-center whitespace-nowrap">
              2026. 06. 21(일) 20:00 데뷔
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className="p-1.5 hover:bg-white/10 text-gray-500 hover:text-white transition-colors h-8 w-8"
            >
              <Copy className="size-4" />
              <span className="sr-only">Copy command</span>
            </Button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Button asChild className="h-10 px-6 bg-white hover:bg-gray-200 text-black font-medium text-sm border border-white">
            <Link href="https://chzzk.irislab.co.kr" target="_blank" rel="noopener noreferrer">
              치지직
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 px-6 bg-transparent hover:bg-white/5 text-white font-medium text-sm border-border"
          >
            <Link href="https://youtube.irislab.co.kr" target="_blank" rel="noopener noreferrer">
              유튜브
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
