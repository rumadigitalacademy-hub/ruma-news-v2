import type { APIRoute } from 'astro';

// Google Search Console ownership check. Do not delete this file, or verification is lost.
export const GET: APIRoute = () =>
  new Response('google-site-verification: google5cd5e9e841040425.html', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
