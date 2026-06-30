import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 42" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="2" width="32" height="36" rx="4" ry="4" fill="currentColor" opacity="0.15" />
            <path
                d="M20 6L10 11.5V26.5L20 32L30 26.5V11.5L20 6Z"
                fill="currentColor"
                opacity="0.9"
            />
            <path
                d="M15 17H25M15 21H22"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
            />
        </svg>
    );
}
