import type { NextConfig } from "next";

const nextConfig : NextConfig = {
    reactStrictMode: true,

    images: {
        // domains: ["images.gopermis.be"],
    },

    webpack(config) {
        const fileLoaderRule = config.module.rules.find(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (rule: any) => rule.test && rule.test.test && rule.test.test(".svg")
        );
        if (fileLoaderRule) {
            fileLoaderRule.exclude = /\.svg$/i;
        }

        config.module.rules.push({
            test: /\.svg$/i,
            issuer: /\.[jt]sx?$/,
            use: [
                {
                    loader: "@svgr/webpack",
                    options: {
                        icon: true,
                        svgo: true,
                        svgoConfig: {
                            plugins: [
                                {
                                    name: "preset-default",
                                    params: {
                                        overrides: { removeViewBox: false },
                                    },
                                },
                                "convertColors",
                            ],
                        },
                    },
                },
            ],
        });

        return config;
    },
};

module.exports = nextConfig;

