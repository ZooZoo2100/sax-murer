import React from 'react';

export default function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor', 
    '@id': 'https://www.sax-murer.dk/#business',
    'name': 'Sakskøbing Murerfirma ApS',
    'alternateName': 'Sax-Murer',
    'description': 'Lokalt forankret murerfirma i Sakskøbing (Lolland-Falster), der udfører traditionelt murerarbejde, støbning af betongulve, epoxygulve, badeværelsesrenovering og totalentreprise. Vi bygger på kvalitet, tillid og overholdte aftaler.',
    'url': 'https://www.sax-murer.dk/',
    'telephone': '+45 40 94 92 85',
    'email': 'jan@sax-murer.dk',
    'priceRange': 'DKK',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Rønnebærvej 3a',
      'addressLocality': 'Sakskøbing',
      'postalCode': '4990',
      'addressCountry': 'DK'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '54.7951',
      'longitude': '11.6443'
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday'
      ],
      'opens': '07:00',
      'closes': '16:00'
    },
    'areaServed': [
      {
        '@type': 'AdministrativeArea',
        'name': 'Lolland'
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Falster'
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Sjælland'
      }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Murer- og entreprenørydelser',
      'itemListElement': [
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Murerarbejde',
            'description': 'Klassisk murerarbejde inkl. facaderenovering, omfugning og flisearbejde.'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Betongulve',
            'description': 'Støbning af rå og polerede betongulve (New Yorker gulve).'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Epoxygulve',
            'description': 'Slidstærke, fugefrie epoxygulve til private og erhverv.'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Badeværelser',
            'description': 'Komplet renovering af badeværelser inkl. vådrumssikring og klinkearbejde.'
          }
        },
        {
          '@type': 'Offer',
          'itemOffered': {
            '@type': 'Service',
            'name': 'Totalentreprise',
            'description': 'Vi styrer dit byggeprojekt fra start til slut i samarbejde med faste underleverandører.'
          }
        }
      ]
    },
    'logo': 'https://www.sax-murer.dk/images/logo.png',
    'sameAs': [
      'https://www.facebook.com/profile.php?id=100053630334109'
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
