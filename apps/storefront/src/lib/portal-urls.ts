export const vendor = process.env.NEXT_PUBLIC_VENDOR_URL?.replace(/\/+$/, "") ||
  (process.env.NODE_ENV === "development" ? "http://localhost:7002" : "")
export const admin = process.env.NEXT_PUBLIC_ADMIN_URL?.replace(/\/+$/, "") ||
  (process.env.NODE_ENV === "development" ? "http://localhost:7001" : "")
