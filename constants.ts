import { TripData } from './types';

export const TRIP_DATA: TripData = {
  stops: [
    {
      id: "delhi-depart",
      title: "Delhi",
      date: "Dec 25",
      type: "departure",
      desc: "Board the Volvo bus from Majnu Ka Tila. Overnight journey to the mountains.",
      icon: "fa-bus"
    },
    {
      id: "aut",
      title: "Aut Tunnel",
      date: "Dec 26 (Morning)",
      type: "transit",
      desc: "Morning arrival. Switch to a private taxi for the Tirthan Valley route.",
      icon: "fa-taxi"
    },
    {
      id: "jibhi",
      title: "Jibhi",
      date: "Dec 26 - 28",
      type: "stay",
      desc: "A hidden gem with wooden cottages and waterfalls. Stay for 2 nights.",
      icon: "fa-tree",
      search_url: "https://www.airbnb.co.in/s/Jibhi--Himachal-Pradesh/homes?place_id=ChIJP9X4nEquBTkRVqtPCueHqaw&refinement_paths%5B%5D=%2Fhomes&checkin=2025-12-26&checkout=2025-12-28&date_picker_type=calendar&adults=2&guests=2&search_type=AUTOSUGGEST",
      accommodations: [
        { name: "Treehouse in Tandi", link: "https://www.airbnb.co.in/rooms/1566702627981487463?adults=2&check_in=2025-12-26&check_out=2025-12-28", img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1566702627981487463/original/fc1d8fd7-b132-4d25-bccf-644fb4de03a1.jpeg?im_w=1200" },
        { name: "Chirag Duplex Cottage", link: "https://www.airbnb.co.in/rooms/1134402854355449656?adults=2&check_in=2025-12-26&check_out=2025-12-28", img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1134402854355449656/original/fb4ddc14-1564-4e9b-abd3-b31a0df329e2.jpeg?im_w=1200" },
        { name: "Hikers Wooden Cottage", link: "https://www.airbnb.co.in/rooms/1079512661034495447?adults=2&check_in=2025-12-26&check_out=2025-12-28", img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1079512661034495447/original/400d6314-ca58-4e0e-9ad5-70f3031c80c2.jpeg?im_w=1200" },
        { name: "The White Pearl", link: "https://www.airbnb.co.in/rooms/1305206201333554958?adults=2&check_in=2025-12-26&check_out=2025-12-28", img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1305206201333554958/original/7909da55-035a-4128-b657-64b01b0b0045.jpeg?im_w=1200" },
        { name: "Anantmaya Cabin", link: "https://www.airbnb.co.in/rooms/1126693550778170086?adults=2&check_in=2025-12-26&check_out=2025-12-28", img: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTEyNjY5MzU1MDc3ODE3MDA4Ng%3D%3D/original/77370637-bca3-4457-ade4-e371fb1c2a0d.jpeg?im_w=1440" },
        { name: "Nebula Nook", link: "https://en.planetofhotels.com/india/jibhi/nebula-nook-cottages?checkin=2025-12-26&checkout=2025-12-27", img: "https://q-xx.bstatic.com/xdata/images/hotel/max1920x1080/496770600.webp?k=ef9e11cd9af902dab3ce32e6b213dde364cb127ccfdee5c9b1740cc5c121e58f&o=" }
      ],
      places_to_visit: [
        { name: "Jalori Pass", link: "https://www.google.com/maps/place/Adventure+hub+360+(jalori+pass)/@31.5357807,77.3790247" },
        { name: "Serolsar Lake", link: "https://www.google.com/maps/place/Seruvalsar+and+Manimahesh+Lake/@31.5374037,77.4141674" },
        { name: "Jibhi Waterfall", link: "https://www.google.com/maps/search/jibhi+waterfall" }
      ]
    },
    {
      id: "manali",
      title: "Manali",
      date: "Dec 28 - 31",
      type: "stay",
      desc: "Adventure hub. Solang Valley, cafes, and mountain views. Stay for 3 nights.",
      icon: "fa-mountain",
      search_url: "https://www.airbnb.co.in/s/Manali--Himachal-Pradesh/homes?place_id=ChIJP9A_FgiHBDkRzXZQvg6oKYE&refinement_paths%5B%5D=%2Fhomes&checkin=2025-12-28&checkout=2025-12-30",
      accommodations: [
        { name: "Fernweh—Balcony Room", link: "https://www.airbnb.co.in/rooms/50758412?adults=2&check_in=2025-12-28&check_out=2025-12-30", img: "https://a0.muscache.com/im/pictures/a0df622c-325f-4c59-a2a1-b1ca861fdc4b.jpg?im_w=1200" },
        { name: "Aura | Premium", link: "https://www.airbnb.co.in/rooms/1312898958156537821?check_in=2025-12-28&check_out=2025-12-30", img: "https://a0.muscache.com/im/pictures/hosting/Hosting-1312898958156537821/original/2edda5df-e02f-4a61-aea4-3ab15e310078.jpeg?im_w=1200" },
        { name: "Chichoga Heights", link: "https://www.booking.com/hotel/in/chichoga-heights-manali.html", img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/428178521.jpg?k=bc8a9ee87c82c445528285771378551bfb51f4fae9b54db83da36795a3d6e198&o=" }
      ],
      places_to_visit: [
        { name: "Mall Road", link: "https://www.google.com/maps/place/Mall+Rd,+Manali" },
        { name: "Hidimba Devi Temple", link: "https://www.google.com/maps/place/Hadimba+Devi+Temple" },
        { name: "Solang Valley", link: "https://www.google.com/maps/place/Solang+Valley" },
        { name: "Old Manali Cafes", link: "https://www.google.com/maps/search/old+manali+cafes" }
      ]
    },
    {
      id: "delhi-return",
      title: "Back to Delhi",
      date: "Jan 1",
      type: "return",
      desc: "Overnight Volvo from Manali. Arrive back in Delhi with a bag full of memories.",
      icon: "fa-home"
    }
  ]
};