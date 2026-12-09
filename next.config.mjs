/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production";

const strapiOrigins = [
  "https://inl-production.up.railway.app",
  "https://inlstrapistorage.blob.core.windows.net",
  ...(isDev ? ["http://localhost:1337"] : []),
].join(" ");

const cspDirectives = [
  "default-src 'self'",
  `img-src 'self' data: blob: ${strapiOrigins}`,
  `media-src 'self' blob: ${strapiOrigins}`,
  `connect-src 'self' ${strapiOrigins}`,
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval'" : ""}`.trim(),
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const permissionsPolicy = [
  "camera=()",
  "microphone=()",
  "geolocation=()",
  "payment=()",
  "usb=()",
  "magnetometer=()",
  "gyroscope=()",
  "accelerometer=()",
  "browsing-topics=()",
].join(", ");

const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    remotePatterns: [
      ...(isDev
        ? [
            {
              protocol: "http",
              hostname: "localhost",
              port: "1337",
              pathname: "/uploads/**",
            },
          ]
        : []),
      {
        protocol: "https",
        hostname: "inl-production.up.railway.app",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "inlstrapistorage.blob.core.windows.net",
        pathname: "/uploads/**",
      },
    ],
    dangerouslyAllowLocalIP: isDev,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspDirectives,
          },
          {
            key: "Permissions-Policy",
            value: permissionsPolicy,
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          // Se activa solo si los recursos externos (Azure Blob)
          // envía Cross-Origin-Resource-Policy: cross-origin sin bloquear imágenes/medios.
          // {
          //   key: "Cross-Origin-Embedder-Policy",
          //   value: "require-corp",
          // },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;