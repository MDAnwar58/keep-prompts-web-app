import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';
import Heading from '@/components/heading';
import { edit } from '@/routes/admin/appearance';

export default function AdminAppearance() {
    return (
        <>
            <Head title="Admin Appearance settings" />

            <h1 className="sr-only">Admin Appearance settings</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Appearance settings"
                    description="Update the appearance settings for your account"
                />
                <AppearanceTabs />
            </div>
        </>
    );
}

AdminAppearance.layout = {
    breadcrumbs: [
        {
            title: 'Admin Appearance settings',
            href: edit(),
        },
    ],
};
