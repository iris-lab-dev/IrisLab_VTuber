import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full bg-background py-12 px-6 md:px-8 max-w-[1400px] mx-auto border-t border-border">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="size-4 bg-primary flex items-center justify-center rounded-[1px]" />
            <span className="text-white font-medium text-sm">IRIS Lab Co.,Ltd.</span>
          </div>
          <p className="text-xs text-gray-500">
            주식회사 아이리스랩<br />
            대표 : 이종우 | 사업자등록번호 : 723-88-03656<br />
            주소 : 경상남도 양산시 하북면 지곡1길 8 1동 406호<br />
            이메일 : contact@irislab.co.kr | 연락처 : 070-8970-6780
          </p>
        </div>
        
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-mono text-white uppercase tracking-wider">SNS</h4>
          <Link href="https://irislab.co.kr" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">Homepage</Link>
          <Link href="https://youtube.irislab.co.kr"  target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">YouTube</Link>
          <Link href="https://chzzk.irislab.co.kr" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">Chzzk</Link>
        <Link href="https://discord.irislab.co.kr" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">Discord</Link>
          <Link href="https://github.com/iris-lab-dev" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">Github</Link>
          <Link href="https://toon.at/donate/irislab" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">Toonation</Link>

        </div>
        
        
     
      </div>
    </footer>
  )
}
