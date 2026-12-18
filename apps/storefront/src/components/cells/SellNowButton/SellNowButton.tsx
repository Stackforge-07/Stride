import { vendor } from "@/lib/portal-urls"
import { Button } from '@/components/atoms/Button/Button';
import { ArrowRightIcon } from "@/icons"
import Link from "next/link"

export const SellNowButton = () => {
  if (!vendor) return null
  return (
    <Link
      href={vendor + "/register"}
    >
      <Button className="group uppercase !font-bold pl-12 gap-1 flex items-center">
        Sell now
        <ArrowRightIcon
          color="white"
          className="w-5 h-5 group-hover:opacity-100 opacity-0 transition-all duration-300"
        />
      </Button>
    </Link>
  )
}
