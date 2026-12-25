Programs


GET
/api/Programs


Parameters
Cancel
Name	Description
PageNumber
integer($int32)
(query)
PageNumber
PageSize
integer($int32)
(query)
PageSize
MinPrice
number($double)
(query)
MinPrice
MaxPrice
number($double)
(query)
MaxPrice
SearchItem
string
(query)
SearchItem
CategoryId
integer($int32)
(query)
CategoryId
includeInactive
boolean
(query)

false
Accept-Language
string
(header)
en
Execute
Clear
Responses
Curl

curl -X 'GET' \
  'https://spa.flyasp.net/api/Programs?includeInactive=false' \
  -H 'accept: text/plain' \
  -H 'Accept-Language: en' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk4MDMyODQwfQ.s3vRToFYfXEF7DYLVm1hyJWJEMcWS-KvCfBzC8V0l4I'
Request URL
https://spa.flyasp.net/api/Programs?includeInactive=false
Server response
Code	Details
200	
Response body
Download
{
  "success": true,
  "message": "Programs Data",
  "data": [
    {
      "id": 2,
      "markerID": "672907",
      "name": "Orange Bay Island Trip",
      "description": "Spend an unforgettable day on Orange Bay Island. Enjoy a boat trip, snorkeling in crystal-clear waters, relaxing on the beach, and exploring the beautiful Red Sea.",
      "icon": null,
      "timeFrom": "08:00:00",
      "price": 35,
      "durationValueMinutes": "",
      "currencyName": "EUR",
      "isActive": true,
      "createdBy": "Karim Ayman",
      "createdAt": "2026-12-21T15:21:37.044854",
      "averageRating": 0,
      "totalReviews": 0,
      "categoryId": 16,
      "categoryName": "Uncategorized",
      "highlights": [
        "Visit the beautiful Orange Bay Island",
        "Snorkeling in the Red Sea",
        "Relaxing beach experience"
      ],
      "includes": [
        "Hotel pickup and drop-off",
        "Lunch and soft drinks on board",
        "Snorkeling equipment"
      ],
      "excludes": [
        "Personal expenses",
        "Professional underwater photography"
      ],
      "images": []
    },
    {
      "id": 1,
      "markerID": "990386",
      "name": "Desert Safari Adventure",
      "description": "Enjoy an exciting desert safari with quad biking, Bedouin village visits, and a traditional dinner.",
      "icon": null,
      "timeFrom": "14:00:00",
      "price": 25,
      "durationValueMinutes": "",
      "currencyName": "EUR",
      "isActive": true,
      "createdBy": "Karim Ayman",
      "createdAt": "2026-12-21T15:18:19.1009932",
      "averageRating": 0,
      "totalReviews": 0,
      "categoryId": 16,
      "categoryName": "Uncategorized",
      "highlights": [
        "Quad biking across the desert",
        "Visit a traditional Bedouin village"
      ],
      "includes": [
        "Hotel pickup and drop-off",
        "Professional tour guide"
      ],
      "excludes": [
        "Personal expenses",
        "Optional tips"
      ],
      "images": [
        {
          "id": 1,
          "imageUrl": "images/Programs/1a5c54de-c659-4a23-bf90-2d7a6ada607f.webp",
          "isPrimary": true
        },
        {
          "id": 2,
          "imageUrl": "images/Programs/85d07cfd-d2cf-457e-ad6a-df0e7d3e67e2.webp",
          "isPrimary": false
        }
      ]
    }
  ]
}
Response headers
 content-type: application/json; charset=utf-8 
 date: Wed,23 Dec 2026 13:24:32 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": [
    {
      "id": 0,
      "markerID": "string",
      "name": "string",
      "description": "string",
      "icon": "string",
      "timeFrom": "string",
      "price": 0,
      "durationValueMinutes": "string",
      "currencyName": "string",
      "isActive": true,
      "createdBy": "string",
      "createdAt": "2026-12-23T14:06:20.292Z",
      "averageRating": 0,
      "totalReviews": 0,
      "categoryId": 0,
      "categoryName": "string",
      "highlights": [
        "string"
      ],
      "includes": [
        "string"
      ],
      "excludes": [
        "string"
      ],
      "images": [
        {
          "id": 0,
          "imageUrl": "string",
          "isPrimary": true
        }
      ]
    }
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

POST
/api/Programs


Parameters
Cancel
Reset
No parameters

Request body

application/json
{
  "name": {
    "en": "Luxury Facial Treatment",
    "fr": "Soin du Visage de Luxe",
    "ru": "Роскошный уход за лицом",
    "ro": "Tratament Facial de Lux",
    "pl": "Luksusowy Zabieg na Twarz"
  },
  "description": {
    "en": "Refresh and nourish your skin with a luxurious facial treatment designed to cleanse, hydrate, and restore your natural glow.",
    "fr": "Rafraîchissez et nourrissez votre peau avec un soin du visage luxueux qui nettoie, hydrate et ravive son éclat naturel.",
    "ru": "Освежите и напитайте кожу с помощью роскошного ухода за лицом, который очищает и увлажняет кожу.",
    "ro": "Revitalizează-ți pielea cu un tratament facial de lux care curăță și hidratează pielea.",
    "pl": "Odśwież i odżyw swoją skórę dzięki luksusowemu zabiegowi, który oczyszcza i nawilża skórę."
  },
  "icon": "",
  "timeFrom": "12:00:00",
  "price": 30,
  "durationValueMinutes": "45",
  "categoryId": 17,
  "highlights": [
    {
      "en": "Deep facial cleansing",
      "fr": "Nettoyage profond du visage",
      "ru": "Глубокое очищение лица",
      "ro": "Curățare facială profundă",
      "pl": "Głębokie oczyszczanie twarzy"
    },
    {
      "en": "Skin hydration",
      "fr": "Hydratation de la peau",
      "ru": "Увлажнение кожи",
      "ro": "Hidratarea pielii",
      "pl": "Nawilżenie skóry"
    }
  ],
  "includes": [
    {
      "en": "45-minute facial treatment",
      "fr": "Soin du visage de 45 minutes",
      "ru": "45-минутный уход за лицом",
      "ro": "Tratament facial de 45 de minute",
      "pl": "45-minutowy zabieg na twarz"
    }
  ],
  "excludes": [
    {
      "en": "Additional beauty services",
      "fr": "Services de beauté supplémentaires",
      "ru": "Дополнительные услуги красоты",
      "ro": "Servicii suplimentare de înfrumusețare",
      "pl": "Dodatkowe usługi kosmetyczne"
    }
  ]
}
Execute
Clear
Responses
Curl

curl -X 'POST' \
  'https://spa.flyasp.net/api/Programs' \
  -H 'accept: text/plain' \
  -H 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk4MDMyODQwfQ.s3vRToFYfXEF7DYLVm1hyJWJEMcWS-KvCfBzC8V0l4I' \
  -H 'Content-Type: application/json' \
  -d '{
  "name": {
    "en": "Luxury Facial Treatment",
    "fr": "Soin du Visage de Luxe",
    "ru": "Роскошный уход за лицом",
    "ro": "Tratament Facial de Lux",
    "pl": "Luksusowy Zabieg na Twarz"
  },
  "description": {
    "en": "Refresh and nourish your skin with a luxurious facial treatment designed to cleanse, hydrate, and restore your natural glow.",
    "fr": "Rafraîchissez et nourrissez votre peau avec un soin du visage luxueux qui nettoie, hydrate et ravive son éclat naturel.",
    "ru": "Освежите и напитайте кожу с помощью роскошного ухода за лицом, который очищает и увлажняет кожу.",
    "ro": "Revitalizează-ți pielea cu un tratament facial de lux care curăță și hidratează pielea.",
    "pl": "Odśwież i odżyw swoją skórę dzięki luksusowemu zabiegowi, który oczyszcza i nawilża skórę."
  },
  "icon": "",
  "timeFrom": "12:00:00",
  "price": 30,
  "durationValueMinutes": "45",
  "categoryId": 17,
  "highlights": [
    {
      "en": "Deep facial cleansing",
      "fr": "Nettoyage profond du visage",
      "ru": "Глубокое очищение лица",
      "ro": "Curățare facială profundă",
      "pl": "Głębokie oczyszczanie twarzy"
    },
    {
      "en": "Skin hydration",
      "fr": "Hydratation de la peau",
      "ru": "Увлажнение кожи",
      "ro": "Hidratarea pielii",
      "pl": "Nawilżenie skóry"
    }
  ],
  "includes": [
    {
      "en": "45-minute facial treatment",
      "fr": "Soin du visage de 45 minutes",
      "ru": "45-минутный уход за лицом",
      "ro": "Tratament facial de 45 de minute",
      "pl": "45-minutowy zabieg na twarz"
    }
  ],
  "excludes": [
    {
      "en": "Additional beauty services",
      "fr": "Services de beauté supplémentaires",
      "ru": "Дополнительные услуги красоты",
      "ro": "Servicii suplimentare de înfrumusețare",
      "pl": "Dodatkowe usługi kosmetyczne"
    }
  ]
}'
Request URL
https://spa.flyasp.net/api/Programs
Server response
Code	Details
200	
Response body
Download
{
  "success": true,
  "message": "Program Created Successfully",
  "data": {
    "id": 5,
    "markerID": "763202",
    "name": "Luxury Facial Treatment",
    "description": "Refresh and nourish your skin with a luxurious facial treatment designed to cleanse, hydrate, and restore your natural glow.",
    "icon": "",
    "timeFrom": "12:00:00",
    "price": 30,
    "durationValueMinutes": "45",
    "currencyName": "EUR",
    "isActive": true,
    "createdBy": "Karim Ayman",
    "createdAt": "2026-12-23T13:36:15.5908806Z",
    "averageRating": 0,
    "totalReviews": 0,
    "categoryId": 17,
    "categoryName": "string",
    "highlights": [
      "Deep facial cleansing",
      "Skin hydration"
    ],
    "includes": [
      "45-minute facial treatment"
    ],
    "excludes": [
      "Additional beauty services"
    ],
    "images": []
  }
}
Response headers
 access-control-allow-origin: * 
 content-type: application/json; charset=utf-8 
 date: Wed,23 Dec 2026 13:36:15 GMT 
 x-powered-by: ASP.NET 
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "markerID": "string",
    "name": "string",
    "description": "string",
    "icon": "string",
    "timeFrom": "string",
    "price": 0,
    "durationValueMinutes": "string",
    "currencyName": "string",
    "isActive": true,
    "createdBy": "string",
    "createdAt": "2026-12-23T14:06:20.195Z",
    "averageRating": 0,
    "totalReviews": 0,
    "categoryId": 0,
    "categoryName": "string",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

PUT
/api/Programs


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "id": 0,
  "name": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "pl": "string"
  },
  "description": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "pl": "string"
  },
  "icon": "string",
  "timeFrom": "string",
  "price": 0,
  "durationValueMinutes": "string",
  "categoryId": 0,
  "highlights": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "pl": "string"
    }
  ],
  "includes": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "pl": "string"
    }
  ],
  "excludes": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "pl": "string"
    }
  ]
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "markerID": "string",
    "name": "string",
    "description": "string",
    "icon": "string",
    "timeFrom": "string",
    "price": 0,
    "durationValueMinutes": "string",
    "currencyName": "string",
    "isActive": true,
    "createdBy": "string",
    "createdAt": "2026-12-23T14:06:20.202Z",
    "averageRating": 0,
    "totalReviews": 0,
    "categoryId": 0,
    "categoryName": "string",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/Programs/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Accept-Language
string
(header)
Default value : en

en
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "markerID": "string",
    "name": "string",
    "description": "string",
    "icon": "string",
    "timeFrom": "string",
    "price": 0,
    "durationValueMinutes": "string",
    "currencyName": "string",
    "isActive": true,
    "createdBy": "string",
    "createdAt": "2026-12-23T14:06:20.211Z",
    "averageRating": 0,
    "totalReviews": 0,
    "categoryId": 0,
    "categoryName": "string",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/Programs/marker/{markerId}


Parameters
Try it out
Name	Description
markerId *
string
(path)
markerId
Accept-Language
string
(header)
Default value : en

en
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "id": 0,
    "markerID": "string",
    "name": "string",
    "description": "string",
    "icon": "string",
    "timeFrom": "string",
    "price": 0,
    "durationValueMinutes": "string",
    "currencyName": "string",
    "isActive": true,
    "createdBy": "string",
    "createdAt": "2026-12-23T14:06:20.217Z",
    "averageRating": 0,
    "totalReviews": 0,
    "categoryId": 0,
    "categoryName": "string",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

DELETE
/api/Programs/{id}/deactivate


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

PUT
/api/Programs/{id}/reactivate


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

POST
/api/Programs/{id}/image


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Request body

multipart/form-data
Images
array
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": [
    {
      "id": 0,
      "imageUrl": "string"
    }
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

DELETE
/api/Programs/{id}/image/{imageId}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
imageId *
integer($int32)
(path)
imageId
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

PUT
/api/Programs/{id}/image/{imageId}/set-primary


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
imageId *
integer($int32)
(path)
imageId
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}