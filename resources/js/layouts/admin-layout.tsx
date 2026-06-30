import { AdminSidebar } from '@/components/app-sidebar-admin';
import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import type { BreadcrumbItem } from '@/types';

export default function AdminLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs} sidebar={<AdminSidebar />}>
            {children}
        </AppLayoutTemplate>
    );
}
