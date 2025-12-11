 'use client'
import React from 'react'
import { usePathname, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Header from "@/components/shared/header/Header";
import NavigationManu from "@/components/shared/navigationMenu/NavigationMenu";
import SupportDetails from "@/components/supportDetails";
import useBootstrapUtils from "@/hooks/useBootstrapUtils"
// const useBootstrapUtils = dynamic(() => import('@/hooks/useBootstrapUtils'), { ssr: false })

export default function DuplicateLayout({ children }) {
    const pathName = usePathname()
    useBootstrapUtils(pathName)
    const router = useRouter()

    React.useEffect(() => {
        try {
            const token = localStorage.getItem('auth_token')
            if (!token) {
                router.push('/authentication/login/minimal')
                return
            }

            // try to decode JWT payload to check expiry and role (client-side only)
            try {
                const parts = token.split('.')
                if (parts.length === 3) {
                    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
                    if (payload.exp && payload.exp * 1000 < Date.now()) {
                        // token expired
                        localStorage.removeItem('auth_token')
                        router.push('/authentication/login/minimal')
                        return
                    }
                    // you can use payload.roleId or payload.role_id depending on token
                    // keep it available on window for debugging / UI use
                    window.__auth_payload = payload
                }
            } catch (e) {
                // ignore malformed token
            }
        } catch (e) {
            // ignore during SSR
        }
    }, [])
    return (
        <>
            <Header />
            <NavigationManu />
            <main className="nxl-container">
                <div className="nxl-content">
                    {children}
                </div>
            </main>
            <SupportDetails />
        </>

    );
}
