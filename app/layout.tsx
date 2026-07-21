import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

// Importing fonts
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dr. Dua Clinic | General Physician Doctor in Jalandhar, Punjab',
  description: 'Book online or call 78889 76462. Dr. Dua Clinic is the highly-rated general physician clinic in Jawahar Nagar, Jalandhar. Rated 4.9/5 stars based on 167+ patient reviews. Treating fever, seasonal illness, diabetes, blood pressure, skin allergies, melasma, and sinus issues.',
  keywords: [
    'doctor clinic in jalandhar',
    'general physician in jalandhar',
    'dr dua clinic jalandhar',
    'jalandhar physician clinic',
    'skin pigmentation treatment jalandhar',
    'melasma treatment jalandhar',
    'fever doctor jalandhar',
    'diabetes management jalandhar',
    'best clinic near bus stand jalandhar'
  ],
  authors: [{ name: 'Dr. Dua' }],
  metadataBase: new URL('https://drduaclinic.com'), // fallback base
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Dr. Dua Clinic | General Physician Doctor in Jalandhar, Punjab',
    description: 'Dr. Dua Clinic is Jalandhar\'s trusted family clinic. Expert treatment for general illnesses, skin allergies, melasma, and diabetes. 4.9★ with 167+ reviews.',
    url: 'https://drduaclinic.com',
    siteName: 'Dr. Dua Clinic',
    images: [
      {
        url: 'https://picsum.photos/seed/drduaclinic/1200/630',
        width: 1200,
        height: 630,
        alt: 'Dr. Dua Clinic General Physician Doctor Jalandhar',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Dua Clinic | General Physician Jalandhar',
    description: 'Dr. Dua Clinic is Jalandhar\'s trusted family clinic. Expert treatment for general illnesses, skin allergies, melasma, and diabetes. 4.9★ with 167+ reviews.',
    images: ['https://picsum.photos/seed/drduaclinic/1200/630'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Rich Structured Data for SEO (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": "https://drduaclinic.com/#clinic",
        "name": "Dr. Dua Clinic",
        "url": "https://drduaclinic.com",
        "logo": "https://picsum.photos/seed/drduaclinic/200/200",
        "image": "https://picsum.photos/seed/drduaclinic/800/600",
        "telephone": "+91-78889-76462",
        "priceRange": "$$",
        "rating": {
          "@type": "Rating",
          "ratingValue": "4.9",
          "bestRating": "5",
          "ratingCount": "167"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Green Park, 124-B, Near Bus Stand, Opposite Bus Stand",
          "addressLocality": "Jalandhar",
          "addressRegion": "Punjab",
          "postalCode": "144001",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "31.3256",
          "longitude": "75.5792"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": "09:00",
            "closes": "21:30"
          }
        ],
        "medicalSpecialty": [
          "GeneralPractice",
          "FamilyPractice"
        ]
      },
      {
        "@type": "Physician",
        "@id": "https://drduaclinic.com/#doctor",
        "name": "Dr. Dua",
        "image": "https://picsum.photos/seed/drduadoctor/400/400",
        "telephone": "+91-78889-76462",
        "medicalSpecialty": "GeneralPractice",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Green Park, 124-B, Near Bus Stand, Opposite Bus Stand",
          "addressLocality": "Jalandhar",
          "addressRegion": "Punjab",
          "postalCode": "144001",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://drduaclinic.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://drduaclinic.com#services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Contact",
            "item": "https://drduaclinic.com#contact"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do I need an appointment before visiting?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While we accept walk-in patients, we highly recommend booking an appointment online or calling us at +91 78889 76462 to minimize waiting time."
            }
          },
          {
            "@type": "Question",
            "name": "What are the timings of Dr. Dua Clinic?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The clinic is open 7 days a week, Monday through Sunday, from 9:00 AM to 9:30 PM."
            }
          },
          {
            "@type": "Question",
            "name": "Does Dr. Dua treat skin allergies and skin pigmentation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Dr. Dua is highly experienced in treating skin allergies, skin pigmentation, melasma, and providing effective dermatological advice with high patient satisfaction."
            }
          },
          {
            "@type": "Question",
            "name": "Does the clinic treat chronic diseases like diabetes and blood pressure?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we specialize in long-term health monitoring and management for chronic conditions like Diabetes, Blood Pressure (Hypertension), Thyroid disorders, and elderly health problems."
            }
          },
          {
            "@type": "Question",
            "name": "Where is Dr. Dua Clinic located?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The clinic is centrally located at Green Park, 124-B, Near Bus Stand, Opposite Bus Stand, Jawahar Nagar, Jalandhar, Punjab - 144001."
            }
          }
        ]
      }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
