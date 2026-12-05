"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import CustomCursor from "@/components/CustomCursor";
import PreloaderHome from "@/components/PreloaderHome";
import PageTransition from "@/components/PageTransition";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");
    const isHome = pathname === "/";

    const [canShowPage, setCanShowPage] = useState(false);

    useEffect(() => {
        // Toggle admin-mode class on html element to control cursor styles
        const html = document.documentElement;
        if (isAdmin) {
            html.classList.add("admin-mode");
        } else {
            html.classList.remove("admin-mode");
        }
    }, [isAdmin]);

    useEffect(() => {
        if (isHome) {
            // home uses preloader
            setCanShowPage(false);
            const t = setTimeout(() => setCanShowPage(true), 5000); // 5s preloader for home
            return () => clearTimeout(t);
        } else {
            // other pages: wait for PageTransition animation
            setCanShowPage(false);
        }
    }, [pathname, isHome]);

    return (
        <>
            {!isAdmin && <CustomCursor />}

            {/* HOME PRELOADER */}
            {isHome && !canShowPage && (
                <PreloaderHome onFinish={() => setCanShowPage(true)} />
            )}

            {/* PAGE TRANSITION FOR NON-HOME ROUTES */}
            {!isHome && <PageTransition onFinish={() => setCanShowPage(true)} />}

            <main>
                {/* ⬅ page renders ONLY after animation finishes */}
                {canShowPage && children}
            </main>
        </>
    );
}
