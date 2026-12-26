import React, { ReactNode } from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';

type LayoutProps = {
    children: ReactNode;
    title?: string;
    description?: string;
};

const siteUrl = 'https://wookingwoo.com';
const siteName = 'wookingwoo world';
const pageUrl = `${siteUrl}/`;
const ogImage = `${siteUrl}/images/og.png`;
const ogImageAlt = 'wookingwoo world - Developer & Creator';

// Structured data so search engines can connect the site with its owner's profiles.
const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${pageUrl}#website`,
            url: pageUrl,
            name: siteName,
            alternateName: 'wookingwoo',
            inLanguage: 'en',
            publisher: { '@id': `${pageUrl}#person` },
        },
        {
            '@type': 'Person',
            '@id': `${pageUrl}#person`,
            name: 'wookingwoo',
            url: pageUrl,
            image: ogImage,
            email: 'mailto:contact@wookingwoo.com',
            jobTitle: 'Developer',
            sameAs: [
                'https://github.com/wookingwoo',
                'https://www.linkedin.com/in/ronny-woo',
                'https://blog.wookingwoo.com',
                'https://www.youtube.com/@ronny-drone',
            ],
        },
    ],
};

const Layout = ({
    children,
    title = 'wookingwoo world | Developer & Creator Portfolio',
    description = 'Portfolio of wookingwoo, a developer and creator. Explore web services and side projects built end-to-end, technical skills, drone photography and travel.',
}: LayoutProps) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <meta name="theme-color" content="#0070f3" />
                <link rel="canonical" href={pageUrl} />
                <link rel="icon" href="/icons/favicon.ico" />
                <link rel="icon" type="image/png" sizes="96x96" href="/icons/icon-96.png" />
                <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_US" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:site_name" content={siteName} />
                <meta property="og:url" content={pageUrl} />
                <meta property="og:image" content={ogImage} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content={ogImageAlt} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
                <meta name="twitter:image" content={ogImage} />
                <meta name="twitter:image:alt" content={ogImageAlt} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />
            </Head>

            <Header />

            <main className="flex-grow">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
