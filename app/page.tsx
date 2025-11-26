import HeroSection from "../components/HeroSection";

import DestinationCard from "../components/DestinationCard";
import ReasonCard from "../components/ReasonCard";
import SectionHeader from "../components/SectionHeader";
import IconsRow from "../components/IconRow";

async function fetchJSON(url: string) {
  try {
    console.log(`Fetching: ${url}`);
    const response = await fetch(url, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.error(
        `Failed to fetch ${url}: ${response.status} ${response.statusText}`
      );
      const text = await response.text();
      console.error("Response body:", text.substring(0, 500));
      return [];
    }

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      console.error(`Expected JSON but got ${contentType} from ${url}`);
      const text = await response.text();
      console.error("Response body:", text.substring(0, 500));
      return [];
    }

    const data = await response.json();
    console.log(`Successfully fetched ${url}:`, data.length, "items");
    return data;
  } catch (error) {
    console.error(`Error fetching ${url}:`, error);
    return [];
  }
}

export default async function HomePage() {
  let deals = [];
  let destinations = [];
  let reasons = [];

  try {
    const base = "https://travel-app-snowy-tau.vercel.app/";
    console.log("=== Starting API fetch ===");
    console.log("Base URL:", base);
    console.log("Environment:", process.env.NODE_ENV);

    [deals, destinations, reasons] = await Promise.all([
      fetchJSON(`${base}/api/deals`),
      fetchJSON(`${base}/api/destinations`),
      fetchJSON(`${base}/api/reasons`),
    ]);

    console.log("=== Fetch complete ===");
    console.log("Deals:", deals.length);
    console.log("Destinations:", destinations.length);
    console.log("Reasons:", reasons.length);
  } catch (error) {
    console.error("=== FATAL ERROR in HomePage ===");
    console.error(error);
  }

  return (
    <div>
      <HeroSection
        title="Our biggest sale of the year"
        subtitle="Black Friday travel deals"
        deals={deals}
      />
      <main className="flex flex-col gap-20 p-6 md:p-12 bg-purple-50">
        <section className="bg-neutral-50 py-16 rounded-2xl text-center">
          <SectionHeader
            label=""
            title="Small group adventures that bring the world closer"
          />
          <IconsRow />
        </section>

        <section>
          <SectionHeader
            label="Popular Destinations"
            title="Bucket list meets bold discoveries"
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {destinations.length > 0 ? (
              destinations.map((dest: any) => (
                <DestinationCard key={dest.name} {...dest} />
              ))
            ) : (
              <p className="col-span-4 text-center text-gray-500">
                No destinations available
              </p>
            )}
          </div>
        </section>

        {/* Reasons */}
        <section>
          <SectionHeader
            label="Why travel with G Adventures"
            title="Six reasons you'll love us"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reasons.length > 0 ? (
              reasons.map((reason: any, i: number) => (
                <ReasonCard key={i} {...reason} />
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-500">
                No reasons available
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
