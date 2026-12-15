const paths = {
    customs: 'M3 9l9-6 9 6H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18',
    cargo: 'M2 5h12v12H8m-4 0H2V5m12 5h4l4 4v3h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    advice: 'M3 4h18v13H9l-6 4V4Zm5 5h8m-8 4h5',
    briefcase: 'M3 7h18v13H3zM9 7V4h6v3M3 12h18m-10-1v3h2v-3',
    box: 'M3 7l9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7.5 4.5l9 5',
    document: 'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h6',
    receipt: 'M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21V3Zm4 5h6m-6 4h6m-6 4h3',
    pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    calendar: 'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h2m4 0h2',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2',
};

export function SiteIcon({ name, size = 24 }: { name: keyof typeof paths; size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
            <path d={paths[name]} />
        </svg>
    );
}
