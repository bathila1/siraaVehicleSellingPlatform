import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import Footer from "@/components/Footer";
import Search from "@/components/Search";
import { settingsData } from "@/settings";

import type { Metadata } from "next";
import SearchBarBig from "@/components/SearchBarBig";
import RequestButton from "@/components/RequestButton";
import Image from "next/image";
import UnderConstructionBanner from "@/components/UnderConstructionBanner";

const title = "Cars,Vans,Suvs for sale & Wedding Hire | Vehicle Sale";
const description =
  "Find and sell cars, vans, SUVs and more across all 25 districts in Sri Lanka. With or without driver.";
const image = settingsData.FrontPageMainImage;

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "sell a car Sri Lanka",
    "Vehicleselling platformSri Lanka",
    "Car hire Sri Lanka",
    "Budget carselling platformSri Lanka",
    "Cheap car hire Sri Lanka",
    "Self drive carselling platformSri Lanka",
    "sell a car with driver Sri Lanka",
    "Monthly carselling platformSri Lanka",
    "Weekly carselling platformSri Lanka",
    "Long term carselling platformSri Lanka",
    "Carselling platformnear me",
    "Affordable vehicle hire",
    "Best carselling platformSri Lanka",
    "Airport carselling platformSri Lanka",
    "sell a car Colombo",
    "sell a car Gampaha",
    "sell a car Kandy",
    "sell a car Galle",
    "sell a car Jaffna",
    "Wedding car hire Sri Lanka",
    "Luxury carselling platformSri Lanka",
    "Vanselling platformSri Lanka",
    "sell a bike Sri Lanka",
    "Scooterselling platformSri Lanka",
    "Tuk tukselling platformSri Lanka",
    "24/7 carselling platformservice",
    "Emergency car rental",
    "Online car booking Sri Lanka",
    "sell a car price Sri Lanka",
    "Carselling platformdeals Sri Lanka",
    "Discount car rental",
    "sell a car without deposit",
    "sell a car Katunayake",
    "Bandaranaike Airport car hire",
    "Pick and drop car rental",
    "Intercity car rental",
    "Outstation car hire",
    "Premium car rental",
    "Economy car rental",
    "Family car rental",
    "SUVselling platformSri Lanka",
    "4x4selling platformSri Lanka",
    "Electric carselling platformSri Lanka",
    "Hybrid carselling platformSri Lanka",
    "Petrol car rental",
    "Diesel car rental",
    "sell a car Negombo",
    "sell a car Kalutara",
    "sell a car Kurunegala",
    "sell a car Matara",
    "Toyota Premio  price",
    "Toyota Axio  price",
    "Toyota Allion  price",
    "Suzuki Alto  price",
    "Suzuki Wagon R  price",
    "Suzuki Spacia  price",
    "Toyota Vitz  price",
    "Honda Fit  price",
    "Honda Vezel  price",
    "Honda Grace  price",
    "Toyota Aqua  price",
    "Toyota Prius  price",
    "Nissan Leaf  price",
    "Nissan Dayz  price",
    "Perodua Bezza  price",
    "Perodua Viva Elite  price",
    "Toyota KDH  price",
    "KDH Super GL  price",
    "Commuter van  price",
    "Toyota Hiace  price",
    "Micro Panda  price",
    "Tata Nano  price",
    "Mahindra KUV100  price",
    "MG ZS  price",
    "Mitsubishi Montero  price",
    "Toyota Land Cruiser  price",
    "Toyota Hilux  price",
    "Double cab for sell Sri Lanka",
    "Bajaj Pulsar  price",
    "Honda Dio  price",
    "Yamaha FZ  price",
    "TVS Apache  price",
    "Hero Dash  price",
    "Scooty for sell Sri Lanka",
    "Trail bike for sell Sri Lanka",
    "Mountain bike  price",
    "Off road vehicle rental",
    "7 seater car  price",
    "9 seater van  price",
    "14 seater KDH  price",
    "Luxury wedding car Sri Lanka",
    "Mercedes Benz for sell SL",
    "BMW for sell Sri Lanka",
    "Audi for sell Sri Lanka",
    "Vintage car for sell wedding",
    "Classic car hire Sri Lanka",
    "Limousineselling platformSri Lanka",
    "Automatic car  price",
    "Manual car  price",
    "Small car  price",
    "Big car  price",
    "Hatchback  price",
    "Sedan  price",
    "Crossover  price",
    "Luxury SUV hire",
    "Vellfire for sell Sri Lanka",
    "Alphard for sell Sri Lanka",
    "Caravan for sell Sri Lanka",
    "Motorhomeselling platformSri Lanka",
    "Truckselling platformSri Lanka",
    "Lorry for sell Sri Lanka",
    "Dimo Batta  price",
    "Buddy van  price",
    "Flatbed truck hire",
    "Cooling van  price",
    "Delivery van rental",
    "Work van hire",
    "Passenger van rental",
    "Tourist van Sri Lanka",
    "Private chauffeur service",
    "sell a car Western Province",
    "sell a car Central Province",
    "sell a car Southern Province",
    "sell a car North",
    "sell a car Nugegoda",
    "sell a car Maharagama",
    "sell a car Dehiwala",
    "sell a car Mount Lavinia",
    "sell a car Ratmalana",
    "sell a car Moratuwa",
    "sell a car Panadura",
    "sell a car Horana",
    "sell a car Wattala",
    "sell a car Ja-Ela",
    "sell a car Kadawatha",
    "sell a car Kiribathgoda",
    "sell a car Malabe",
    "sell a car Battaramulla",
    "sell a car Thalawathugoda",
    "sell a car Kottawa",
    "sell a car Homagama",
    "sell a car Piliyandala",
    "sell a car Kesbewa",
    "sell a car Avissawella",
    "sell a car Hanwella",
    "sell a car Minuwangoda",
    "sell a car Mirigama",
    "sell a car Veyangoda",
    "sell a car Beruwala",
    "sell a car Bentota",
    "sell a car Hikkaduwa",
    "sell a car Unawatuna",
    "sell a car Weligama",
    "sell a car Tangalle",
    "sell a car Hambantota",
    "sell a car Peradeniya",
    "sell a car Katugastota",
    "sell a car Nuwara Eliya",
    "sell a car Ella",
    "sell a car Badulla",
    "sell a car Bandarawela",
    "sell a car Ratnapura",
    "sell a car Kegalle",
    "sell a car Chilaw",
    "sell a car Wennappuwa",
    "sell a car Marawila",
    "sell a car Puttalam",
    "sell a car Anuradhapura",
    "sell a car Polonnaruwa",
    "sell a car Dambulla",
    "sell a car Sigiriya",
    "sell a car Trincomalee",
    "sell a car Batticaloa",
    "sell a car Ampara",
    "sell a car Vavuniya",
    "sell a car Mannar",
    "sell a car Kilinochchi",
    "sell a car Mullaithivu",
    "sell a car Point Pedro",
    "sell a car Chavakachcheri",
    "Carselling platformwith GPS",
    "Carselling platformwith child seat",
    "Unlimited mileage car rental",
    "Limited mileage car hire",
    "Fuel efficientselling platformcars",
    "Carselling platforminsurance Sri Lanka",
    "No hidden cost car rental",
    "Secure online payment car rental",
    "Carselling platformcustomer reviews",
    "Verified car owners Sri Lanka",
    "sell a car mobile app",
    "Real time car availability",
    "Instant booking car rental",
    "sell a car cancellation policy",
    "Emergency roadside assistance",
    "Carselling platformterms and conditions",
    "Driver contact details",
    "Carselling platformfor foreigners",
    "International driving permit Sri Lanka",
    "Tourist carselling platformSri Lanka",
    "Expat carselling platformSri Lanka",
    "Diplomat car rental",
    "Corporate car hire Sri Lanka",
    "Staff transport service",
    "Airport transfer service SL",
    "Hotel drop off car rental",
    "Train station pick up car rental",
    "One way carselling platformSri Lanka",
    "Return car at different location",
    "Cleanselling platformcars",
    "Sanitized car rental",
    "Non smokingselling platformcars",
    "Pet friendly car rental",
    "New model cars  price",
    "2024 car models  price",
    "2025 car models  price",
    "Best rated carselling platformagency",
    "Reliable car hire service",
    "Trustworthy carselling platformSri Lanka",
    "Fast carselling platformbooking",
    "How to sell a car in Sri Lanka",
    "Cost of selling a car in Sri Lanka",
    "Self drive vs with driver Sri Lanka",
    "Driving rules in Sri Lanka for foreigners",
    "Best places to visit in Sri Lanka by car",
    "Road trip guide Sri Lanka",
    "Top 10selling platformcars in Sri Lanka",
    "Is it safe to drive in Sri Lanka",
    "Document needed for carselling platformSL",
    "Sri Lanka carselling platformFAQ",
    "Tips for selling a car in SL",
    "Avoid scams in carselling platformSri Lanka",
    "Best fuel forselling platformcars",
    "How to extend carselling platformperiod",
    "Returning aselling platformcar checklist",
    "Parking rules in Colombo",
    "Highway tolls in Sri Lanka",
    "Expressway entry points Sri Lanka",
    "Southern Expressway guide",
    "Katunayake Expressway guide",
    "Central Expressway updates",
    "Best time to book aselling platformcar",
    "Last minute carselling platformdeals",
    "sell a car for long trips",
    "Off roading in Sri Lanka tips",
    "Finding cheap bike rentals SL",
    "Maintaining a Selling vehicle",
    "Reporting carselling platformaccidents",
    "Inspecting aselling platformcar before hire",
    "why sell from us",
    "Crew cab  price",
    "Refrigerated truckselling platformSri Lanka",
    "Freezer van  price",
    "Moving truck rental",
    "Furniture transport Sri Lanka",
    "Tipper truck  price",
    "Crane truck rental",
    "Flatbed trailer hire",
    "Recovery truck service",
    "Car carrier trailer  price",
    "Water tankerselling platformSri Lanka",
    "Fuel tanker hire",
    "Waste management vehicle rental",
    "Office staff transport service",
    "Factory worker transport",
    "School van service Sri Lanka",
    "Luxury bus  price",
    "29 seater bus rental",
    "40 seater bus Sri Lanka",
    "54 seater AC bus",
    "Mini bus  price",
    "Crew transport van",
    "Event logistics vehicle",
    "Exhibition material transport",
    "Heavy equipment transport",
    "Low bed trailer  price",
    "Forkliftselling platformSri Lanka",
    "Backhoe  price",
    "JCB for sell Sri Lanka",
    "Boom truck hire",
    "Mobile workshop van",
    "Ambulance for sell Sri Lanka",
    "Funeral hearse rental",
    "Promotional vehicle hire",
    "Mobile billboard truck",
    "Branding vehicle rental",
    "Campaign vehicle Sri Lanka",
    "Election vehicle rental",
    "Field visit vehicle",
    "Site inspection car",
    "Project vehicle rental",
    "NGO vehicle hire",
    "Government project car rental",
    "UN vehicleselling platformSL",
    "Mining vehicle hire",
    "Plantation vehicle rental",
    "Estate cab  price",
    "Tea estate transport",
    "Off-road 4x4 for hire",
    "Snorkel equipped 4x4",
    "Winch equipped SUV",
    "Camping gear vehicle",
    "Roof top tent car rental",
    "Overlanding vehicle Sri Lanka",
    "Safari jeep  price",
    "Yala safari jeep hire",
    "Wilpattu safari jeep",
    "Udawalawe safari rental",
    "Minneriya safari jeep",
    "Bird watching tour vehicle",
    "VIP backup vehicle hire",
    "Presidential security convoy rental",
    "Bulletproof carselling platformSri Lanka",
    "Armored vehicle hire",
    "Bodyguard with vehicle service",
    "Executive protection transport",
    "Airport VIP lounge transfer",
    "Red carpet event car",
    "Award ceremony vehicle",
    "Celebrity transport Sri Lanka",
    "Music band van rental",
    "Film production vehicle",
    "Camera crew van",
    "Equipment transport for shoots",
    "Wedding car decoration service",
    "Flower car for wedding",
    "Bridal car Sri Lanka",
    "Groom car rental",
    "Bridesmaids transport",
    "Homecoming car rental",
    "Anniversary car hire",
    "Birthday party limo",
    "Graduation ceremony car",
    "Prom night car rental",
    "Bachelor party van",
    "Bachelorette party bus",
    "Night club drop off service",
    "Late night transport Sri Lanka",
    "Weekend getaway car",
    "Holiday Selling vehicle",
    "Christmas vacation car",
    "New Year trip vehicle",
    "Avurudu holiday car rental",
    "Vesak tour bus",
    "Poson pilgrimage transport",
    "Kandy Perahera transport",
    "Nallur festival travel",
    "Kataragama pilgrimage van",
    "Church feast transport",
    "Family reunion van",
    "Sports team transport",
    "Cricket team bus",
    "Football team van",
    "Athlete transport service",
    "Cycling support vehicle",
    "Marathon lead car",
    "Golf club transport",
    "Surfboard carrier car",
    "Diving gear transport van",
    "Island wide car rental",
    "Round trip Sri Lanka car",
    "Multi day tour vehicle",
    "Chauffeur guide Sri Lanka",
    "English speaking driver rental",
    "Chinese speaking guide SL",
    "German speaking driver",
    "French speaking guide rental",
    "Tamil speaking driver Colombo",
    "Sinhala speaking driver",
    "Cultural triangle tour car",
    "Hill country tour van",
    "Down south road trip car",
    "East coast travel vehicle",
    "Jaffna road trip van",
    "Ancient cities tour",
    "Wildlife photography tour vehicle",
    "Adventure travel car rental",
    "Budget traveler car SL",
    "Backpacker bike rental",
    "Luxury tourist transport",
    "Boutique hotel transfer",
    "Villa pick up service",
    "Airbnb carselling platformservice",
    "Shore excursion for cruises",
    "Passenger port pick up",
    "Colombo Port transfer",
    "Hambantota Port car hire",
    "Domestic airport transfer",
    "Cinnamon Air transfer car",
    "Helitours pick up service",
    "Whale watching transport",
    "Turtle hatchery tour car",
    "Tea factory visit van",
    "Gem mine tour vehicle",
    "Hiking trailhead transport",
    "Adam’s Peak transport",
    "Horton Plains van hire",
    "Knuckles range 4x4",
    "Ella to Kandy car service",
    "Scenic route travel car",
    "Expressway rapid transport",
    "Highway intercity car",
    "Overnight stay car rental",
    "Multi city car hire",
    "Cross province vehicle rental",
    "Wayamba province car hire",
    "Sabaragamuwa car rental",
    "Uva province van hire",
    "North Central car rental",
    "Eastern province bike hire",
    "Northern province car rental",
    "Deep south travel van",
    "Coastal road trip car",
    "Cheapest carselling platformin Sri Lanka",
    "Most reliable carselling platformSL",
    "Top rated vehicle hire",
    "Carselling platformprice comparison",
    "Best value for money rental",
    "No credit card car rental",
    "Cash payment car rental",
    "Debit card carselling platformSL",
    "Pay on arrival car hire",
    "Last minuteselling platformdeals",
    "Early bird car booking",
    "Seasonal carselling platformoffers",
    "Festive season car deals",
    "Low season car rental",
    "Peak season vehicle hire",
    "Budget friendly van hire",
    "Premium carselling platformexperience",
    "First class vehicle hire",
    "5 star carselling platformservice",
    "Professional driver hire SL",
    "Experienced chauffeur rental",
    "Safe driving car rental",
    "Insured Selling vehicles",
    "Modern fleet car rental",
    "Well maintained vehicles",
    "Cleanestselling platformcars SL",
    "Smoke free car rental",
    "Female driver for sell SL",
    "Elderly friendly car rental",
    "Wheelchair accessible vehicle",
    "Baby seat included car rental",
    "Roof rack car  price",
    "Large boot space car",
    "High ground clearance car",
    "Fuel efficient car hire",
    "Small engine car  price",
    "Powerful SUV  price",
    "Automatic transmission rental",
    "Manual gear car  price",
    "Tiptronic car  price",
    "Daily staff transport",
    "Monthly corporate car",
    "Yearly vehicle lease",
    "Corporate fleet management",
    "Outsourced transport service",
    "Bank staff transport",
    "IT company transport",
    "BPO staff van",
    "Night shift transport",
    "Employee pick and drop",
    "Executive car lease",
    "Operational lease Sri Lanka",
    "Long term van lease",
    "Short term vehicle rental",
    "Flexible carselling platformplan",
    "No contract car hire",
    "Easy cancellation rental",
    "Replacement vehicle service",
    "Breakdown replacement car",
    "Monthly bike lease",
    "Weekly bikeselling platformSL",
    "Daily scooter hire",
    "Student transport service",
    "University shuttle van",
    "Hospital shuttle service",
    "Shopping mall shuttle",
    "Supermarket delivery vehicle",
    "E-commerce delivery van",
    "Courier service vehicle",
    "Pharmacy delivery bike",
    "Food delivery scooter hire",
    "Last mile delivery vehicle",
    "Logistics partner Sri Lanka",
    "Transport contractor SL",
    "Authorized carselling platformagency",
    "Registered vehicle hire company",
    "SLTDA registered transport",
    "Licensed tourist transport",
    "Professional sell a car SL",
    "Best vehicle Selling platform",
    "Top car hire service Sri Lanka",
    "Car for sale | Wedding Car Hire | Van for sale | Vehicle Sale"
  ],

  // ─── Open Graph (WhatsApp, Facebook previews) ───
  openGraph: {
    title,
    description,
    images: [{ url: image, width: 1200, height: 630 }],
    type: "website",
  },

  // ─── Twitter card ───
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default async function Home() {
  // await new Promise((resolve) => setTimeout(resolve, 3000));
  const supabase = await createClient();

  const { data: vehicles, count } = await supabase
    .from("uploaded_rent_vehicles")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .limit(8);
    
  return (
    <div className="page">
      {/* <Header /> */}

      <UnderConstructionBanner />
      {/* ─── HERO ─── */}
      <section className="hero">
        <div>
          <Link
            href="/login"
            className="btn btn-primary btn-sm"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-2)",
              position: "absolute",
              top: "var(--space-4)", // Spacing from top
              right: "var(--space-4)", // Spacing from right
              zIndex: 10,
              //end right
            }}
          >
            Post Free
          </Link>
        </div>
        <div
          className="container"
          style={{ textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div className="hero-eyebrow">
            🇱🇰 Sri Lanka's Vehicle Selling Platform
          </div>

          <h1 className="hero-title">
            Find Your
            <br />
            <span className="accent">Perfect Vehicle</span>
          </h1>

          {/* <p
            className="hero-sub"
            style={{
              margin: "0 auto",
              textAlign: "center",
              marginBottom: "var(--space-10)",
            }}
          >
            {settingsData.FrontPageMainSmallText}
          </p> */}
          <RequestButton />

          <div>
            <p
              style={{
                color: "white",
                maxWidth: 480,
                lineHeight: 1.6,
                marginBottom: "var(--space-3)",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              <b>Or</b>
            </p>
          </div>

          {/* Search */}
          <SearchBarBig />
          <div style={{ maxWidth: "720px", margin: "0 auto var(--space-12)" }}>
            <Search />
          </div>

          {/* Stats */}
          {/* <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "var(--space-8)",
              flexWrap: "wrap",
            }}
          > */}
            {/* <div className="stat-pill">
              <div className="stat-pill-value">{count?.toLocaleString()}+</div>
              <div className="stat-pill-label">Vehicles Listed</div>
            </div> */}

            {/* <div style={{ width: '1px', height: '36px', backgroundColor: 'rgb(255 255 255 / 0.1)' }} /> 
            <div className="stat-pill">
              <div className="stat-pill-value">25</div>
              <div className="stat-pill-label">Districts</div>
            </div> */}
            {/* <div style={{ width: '1px', height: '36px', backgroundColor: 'rgb(255 255 255 / 0.1)' }} /> */}
            {/* <div className="stat-pill">
              <div className="stat-pill-value">7</div>
              <div className="stat-pill-label">Vehicle Types</div>
            </div> */}
          {/* </div> */}
        </div>
      </section>

      {/* ─── FEATURED VEHICLES ─── */}
      <section style={{ padding: "var(--space-1) 0" }}>
        <div className="container">
          {/* Section header */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "var(--space-8)",
            }}
          >
            {/* <div>
              <p className="label">Recently Added</p>
              <h2 style={{ marginTop: "var(--space-1)" }}>Latest Listings</h2>
            </div> */}
          </div>

          {/* Vehicle Grid */}
          <div
            className="stagger"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "var(--space-4)",
            }}
          >
            {vehicles?.map((car) => (
              <Link
                key={car.id}
                href={`/explore/${car.id}`}
                className="vehicle-card animate-fade-in"
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    height: "100px",
                    overflow: "hidden",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  {car.image_urls?.[0] ? (
                    <Image
                      src={car.image_urls[0]}
                      alt={`${car.make} ${car.model}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 260px"
                      className="vehicle-card-image"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2.5rem",
                        color: "var(--neutral-300)",
                      }}
                    >
                      🚗
                    </div>
                  )}

                  {/* Type badge */}
                  <span
                    className="badge badge-dark"
                    style={{
                      position: "absolute",
                      top: "10px",
                      left: "10px",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {car.type}
                  </span>

                  {/* Driver badge */}
                  {car.with_driver && (
                    <span
                      className="badge badge-red"
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                      }}
                    >
                      👨‍✈️ With Driver
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="vehicle-card-body">
                  <div className="vehicle-card-title">
                    {car.make} {car.model}{" "}
                    <span
                      style={{
                        fontWeight: 400,
                        color: "var(--text-tertiary)",
                        fontSize: "0.85rem",
                      }}
                    >
                      ({car.year})
                    </span>
                  </div>
                  <div className="vehicle-card-sub">📍 {car.district}</div>

                  <div
                    style={{
                      marginTop: "var(--space-3)",
                      paddingTop: "var(--space-3)",
                      borderTop: "1px solid var(--border-default)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div className="vehicle-card-price">
                      Rs. {car.daily_rate?.toLocaleString()}
                      <span>/day</span>
                    </div>
                    <span className="badge badge-gray">{car.fuel_type}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "var(--space-12)" }}>
            <Link href="/login" className="btn btn-primary btn-lg">
              🚗 Post Your Vehicle Free
            </Link>
            <br />
            <br />
            <RequestButton />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
