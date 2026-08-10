import dynamic from 'next/dynamic';

export const DynamicScene = dynamic(() => import('./ExperienceCanvas'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(142,230,209,.14),transparent_35%)]"
    />
  ),
});
