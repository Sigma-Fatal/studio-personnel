'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  AreaChart,
  Book,
  Bot,
  FileText,
  Home,
  MessageSquare,
  Package,
  PanelLeft,
  Settings,
  User,
} from 'lucide-react'
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import Logo from '@/components/icons/Logo'

const navItems = [
  { href: '/admin/dashboard', label: 'Tableau de bord', icon: AreaChart },
  { href: '/admin/projets', label: 'Projets', icon: Package },
  { href: '/admin/blog', label: 'Articles', icon: FileText },
  { href: '/admin/comments', label: 'Commentaires', icon: MessageSquare },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-7 w-7 text-foreground" />
            <span className="text-lg font-semibold font-headline">Admin</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarGroup>
              <SidebarGroupLabel>Gestion</SidebarGroupLabel>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <Link href={item.href} className="w-full">
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Configuration</SidebarGroupLabel>
              <SidebarMenuItem>
                <Link href="/admin/settings" className="w-full">
                  <SidebarMenuButton isActive={pathname.startsWith('/admin/settings')} tooltip="Paramètres">
                    <Settings />
                    <span>Paramètres</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarGroup>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Link href="/" className="w-full">
            <SidebarMenuButton tooltip="Retour au site">
              <Home />
              <span>Retour au site</span>
            </SidebarMenuButton>
          </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger>
            <PanelLeft />
          </SidebarTrigger>
          <h2 className="text-sm font-semibold">
            {navItems.find((item) => item.href === pathname)?.label ||
              'Admin'}
          </h2>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
