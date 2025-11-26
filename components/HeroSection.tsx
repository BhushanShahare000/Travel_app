"use client";
import { Button } from "@/components/ui/button";
import DealCard from "../components/DealCard";

export default function HeroSection({
  title,
  subtitle,
  deals,
}: {
  title: string;
  subtitle: string;
  deals: any[];
}) {
  return (
    <section className="bg-purple-100 p-6 sm:p-10 md:p-16 lg:p-20 text-center">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6">
        <div className="text-left">
          <h3 className="text-purple-700 text-xl sm:text-2xl font-semibold">
            {subtitle}
          </h3>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-purple-800 mt-2">
            {title}
          </h1>
        </div>

        <div className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto mt-2 sm:mt-6 bg-transparent border-2 text-purple-600 border-purple-400 hover:bg-purple-200 hover:border-purple-600">
            Shop the deals →
          </Button>
        </div>
      </div>

      {/* Deals */}
      <section className="mt-8 sm:mt-12 md:mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {deals.length > 0 ? (
            deals.map((deal: any) => <DealCard key={deal.id} {...deal} />)
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No deals available
            </p>
          )}
        </div>
      </section>
    </section>
  );
}
