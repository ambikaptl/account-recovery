const nextConfig = {
  // dev server is opened as https://localhost.activision.com so the .activision.com SSO cookies apply
  allowedDevOrigins: ["localhost.activision.com"],
  async rewrites() {
    const lang = ":lang([a-z]{2}|[a-z]{2}-[a-z]{2})";
    return [{ source: `/${lang}/:path*`, destination: "/:path*?lang=:lang" }];
  },
  images: {
    remotePatterns: [
      ...(process.env.NEXT_PUBLIC_CONTENTSTACK_IMAGE_HOSTNAME
        ? [{ hostname: process.env.NEXT_PUBLIC_CONTENTSTACK_IMAGE_HOSTNAME }]
        : [
            { hostname: "images.contentstack.io" },
            { hostname: "*-images.contentstack.com" },
          ]),
    ],
  },
};

export default nextConfig;
