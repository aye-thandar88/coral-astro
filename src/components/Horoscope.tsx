// src/components/Horoscope.tsx
import React from "react";
import { useGetDailyHoroscopeQuery } from "../api/astroApi";

interface HoroscopeProps {
  sign: string;
}

const Horoscope: React.FC<HoroscopeProps> = ({ sign }) => {
  const { data, error, isLoading } = useGetDailyHoroscopeQuery(sign);

  if (isLoading) return <div className="text-center py-4">Loading...</div>;
  if (error)
    return (
      <div className="text-red-500 text-center py-4">Error fetching data.</div>
    );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
        {sign.charAt(0).toUpperCase() + sign.slice(1)} Horoscope
      </h2>
      {data?.data.horoscope && (
        <p className="text-gray-600 leading-relaxed text-center">
          {data.data.horoscope}
        </p>
      )}
    </div>
  );
};

export default Horoscope;
