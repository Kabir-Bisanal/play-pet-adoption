"use client";

import { useState, useTransition, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOutAdmin } from "@/app/actions/auth";
import { SITE_CONFIG } from "@/config/site";

interface AdminHeaderProps {
  adminEmail?: string;
  activeTab?: "dashboard" | "pets" | "applications";
}

export default function AdminHeader({
  adminEmail = "admin@havenpaws.org",
  activeTab: initialActiveTab = "dashboard",
}: AdminHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isNavigating, startTransition] = useTransition();
  const [optimisticTab, setOptimisticTab] = useState<string | null>(null);

  // Compute active tab from pathname
  let currentTab = initialActiveTab;
  if (pathname === "/admin") currentTab = "dashboard";
  else if (pathname.startsWith("/admin/pets")) currentTab = "pets";
  else if (pathname.startsWith("/admin/applications")) currentTab = "applications";

  // Reset optimistic tab when pathname catches up
  useEffect(() => {
    setOptimisticTab(null);
  }, [pathname]);

  const effectiveTab = optimisticTab || currentTab;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, tab: string) => {
    if (tab === currentTab) return;

    e.preventDefault();
    setOptimisticTab(tab);
    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <header className="admin-header">
      {isNavigating && (
        <div className="admin-header-progress" aria-hidden="true">
          <div className="admin-progress-bar" />
        </div>
      )}

      <div className="container admin-header-inner">
        <div className="admin-header-brand">
          <Link href="/admin" className="admin-brand-link" prefetch={true}>
            <img
              src={SITE_CONFIG.logoMark}
              alt=""
              className="admin-brand-mark"
              width={46}
              height={27}
              decoding="async"
            />
            <span className="admin-brand-badge">ADMIN</span>
            <span className="admin-brand-name">{SITE_CONFIG.brandName}</span>
          </Link>
          <span className="admin-env-pill">One Org • Single Admin</span>
        </div>

        <nav className="admin-nav" aria-label="Admin Navigation">
          <Link
            href="/admin"
            prefetch={true}
            onClick={(e) => handleNavClick(e, "/admin", "dashboard")}
            className={`admin-nav-item ${effectiveTab === "dashboard" ? "active" : ""}`}
          >
            📊 Dashboard
          </Link>
          <Link
            href="/admin/pets"
            prefetch={true}
            onClick={(e) => handleNavClick(e, "/admin/pets", "pets")}
            className={`admin-nav-item ${effectiveTab === "pets" ? "active" : ""}`}
          >
            🐶 Pet Listings
          </Link>
          <Link
            href="/admin/applications"
            prefetch={true}
            onClick={(e) => handleNavClick(e, "/admin/applications", "applications")}
            className={`admin-nav-item ${effectiveTab === "applications" ? "active" : ""}`}
          >
            📝 Applications
          </Link>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-nav-item nav-ext-link"
          >
            Live Site ↗
          </Link>
        </nav>

        <div className="admin-header-user">
          <span className="admin-user-email" title={adminEmail}>
            👤 {adminEmail}
          </span>
          <form action={signOutAdmin}>
            <button type="submit" className="btn-admin-logout" aria-label="Sign out">
              Log Out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
