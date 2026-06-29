import { Studio } from '@/components/studio/Studio'
import Link from 'next/link'
import { Home } from 'lucide-react'

export default function CustomStudioPage() { return <><Link href="/" aria-label="Torna alla gallery" className="fixed bottom-4 left-4 z-50 grid h-10 w-10 place-items-center rounded-full border bg-card shadow-lg hover:text-primary"><Home className="h-4 w-4"/></Link><Studio/></> }
