declare module '@/app/page' {
    export default function Home(props: { searchParams: Promise<{ q?: string }> }): Promise<JSX.Element>;
}

declare module '@/app/layout' {
    export default function RootLayout(props: { children: React.ReactNode }): JSX.Element;
}