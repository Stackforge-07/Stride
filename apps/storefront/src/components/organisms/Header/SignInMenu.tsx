"use client"

import { useEffect, useRef, useState } from "react"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import styles from "./SignInMenu.module.css"

import { admin, vendor } from "@/lib/portal-urls"

export function SignInMenu() {
  const [open, setOpen] = useState(false)
  const wrapper = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", dismiss)
    return () => document.removeEventListener("pointerdown", dismiss)
  }, [open])

  return (
    <div ref={wrapper} className={styles.root}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setOpen(false)
          trigger.current?.focus()
        }
      }}>
      <button ref={trigger} type="button" className={styles.trigger}
        aria-expanded={open} aria-controls="stride-portals" onClick={() => setOpen(!open)}>
        Sign in <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
      </button>
      <nav id="stride-portals" hidden={!open} className={styles.panel} aria-label="Sign in as" onClick={() => setOpen(false)}>
        <strong>Sign in as</strong>
        <LocalizedClientLink href="/login">Customer <span>View orders and addresses</span></LocalizedClientLink>
        {vendor ? <a href={vendor + "/login"}>Shopkeeper <span>Manage products and orders</span></a> : <span>Shopkeeper portal unavailable</span>}
        {admin ? <a href={admin + "/login"}>Admin <span>Manage the marketplace</span></a> : <span>Admin portal unavailable</span>}
        <LocalizedClientLink href="/register">Create a customer account</LocalizedClientLink>
        {vendor && <a href={vendor + "/register"}>Register a shop</a>}
      </nav>
    </div>
  )
}
