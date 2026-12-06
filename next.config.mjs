import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({
  // MDX components (Callout, CodeBlock, ...) are provided per-page via
  // mdx-components.tsx; no global options needed here yet.
});

export default withMDX(nextConfig);
