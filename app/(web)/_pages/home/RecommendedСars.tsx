"use client";
import {useState} from "react";
import Image from "next/image";
import Stars from "../../_components/common/Stars";
import Button from "../../_components/ui/Button";

interface Car {
    id: number;
    carName: string;
    yearOfProduction: string;
    color: string;
    fuelType: string;
    model: string;
    price: string;
    transmission: string;
    sellerName: string;
    sellerPhone: string;
    rating: string;
    carImg: string;
    description: string;
    mileage: string;
}

export default function RecommendedCars() {
    const cars: Car[] = [
        {
            id: 1,
            carName: "Mercedes-Benz C-Class",
            yearOfProduction: "2020",
            color: "White",
            fuelType: "Benzine",
            model: "C-Class",
            price: "45,000 $",
            transmission: "Automatic",
            sellerName: "John Doe",
            sellerPhone: "+998 90 123 45 67",
            rating: "5",
            carImg: "/cars/mercedes-benz-c-class.png",
            description:
                "High-tech and luxurious interior with advanced safety features, premium leather seats, customizable ambient lighting, and cutting-edge infotainment system. Perfect combination of performance and comfort for city and highway driving.",
            mileage: "50,000 km",
        },
        {
            id: 2,
            carName: "BMW 3 Series",
            yearOfProduction: "2021",
            color: "Blue",
            fuelType: "Diesel",
            model: "3 Series",
            price: "42,500 $",
            transmission: "Automatic",
            sellerName: "John Doe",
            sellerPhone: "+998 90 123 45 67",
            rating: "4.8",
            carImg: "/cars/bmw-3-series.png",
            description:
                "Dynamic handling and modern design with sport-tuned suspension, premium interior trim, intuitive digital cockpit, and enhanced fuel efficiency. Ideal for those seeking driving pleasure with luxury.",
            mileage: "35,000 km",
        },
        {
            id: 3,
            carName: "Audi A4",
            yearOfProduction: "2020",
            color: "Gray",
            fuelType: "Benzine",
            model: "A4",
            price: "40,000 $",
            transmission: "Automatic",
            sellerName: "Alex Smith",
            sellerPhone: "+998 91 555 22 11",
            rating: "4.2",
            carImg: "/cars/audi-a4.png",
            description:
                "Premium sedan with comfort, featuring luxurious cabin materials, advanced driver assistance systems, smooth ride, and efficient performance. Suitable for both daily commute and long trips.",
            mileage: "45,000 km",
        },
        {
            id: 4,
            carName: "Toyota Camry",
            yearOfProduction: "2021",
            color: "Black",
            fuelType: "Benzine",
            model: "Camry",
            price: "35,000 $",
            transmission: "Automatic",
            sellerName: "Auto Dealer",
            sellerPhone: "+998 93 777 88 99",
            rating: "4.7",
            carImg: "/cars/toyota-camry.png",
            description:
                "Reliable business sedan with spacious interior, advanced safety technologies, smooth automatic transmission, and fuel-efficient engine. Perfect for executives and families seeking comfort and reliability.",
            mileage: "30,000 km",
        },
        {
            id: 5,
            carName: "Honda Civic",
            yearOfProduction: "2020",
            color: "Red",
            fuelType: "Benzine",
            model: "Civic",
            price: "32,000 $",
            transmission: "Automatic",
            sellerName: "Honda Dealer",
            sellerPhone: "+998 95 222 11 00",
            rating: "4.3",
            carImg: "/cars/honda-civic.png",
            description:
                "Sporty and reliable compact sedan with modern infotainment, aerodynamic design, responsive handling, and efficient fuel consumption. Ideal for young professionals and city driving.",
            mileage: "40,000 km",
        },
        {
            id: 6,
            carName: "Hyundai Elantra",
            yearOfProduction: "2021",
            color: "Black",
            fuelType: "Benzine",
            model: "Elantra",
            price: "28,000 $",
            transmission: "Automatic",
            sellerName: "Hyundai Dealer",
            sellerPhone: "+998 97 444 33 22",
            rating: "4.2",
            carImg: "/cars/hyundai-elantra.png",
            description:
                "Economic sedan with comfortable interior, modern safety features, low maintenance cost, and fuel-efficient engine. Great choice for daily commute and budget-conscious buyers.",
            mileage: "27,000 km",
        },
        {
            id: 7,
            carName: "Toyota Camry",
            yearOfProduction: "2022",
            color: "Blue",
            fuelType: "Benzine",
            model: "Camry",
            price: "32,000 $",
            transmission: "Automatic",
            sellerName: "Toyota Center",
            sellerPhone: "+998 93 666 77 88",
            rating: "4.4",
            carImg: "/cars/toyota-camry-blue.png",
            description:
                "Modern Camry generation with elegant design, advanced driver assist systems, spacious interior, high-quality materials, and smooth driving experience. Ideal for families and professionals.",
            mileage: "22,000 km",
        },
        {
            id: 8,
            carName: "Kia K5",
            yearOfProduction: "2022",
            color: "Black",
            fuelType: "Benzine",
            model: "K5",
            price: "28,000 $",
            transmission: "Automatic",
            sellerName: "Auto Dealer",
            sellerPhone: "+998 93 777 88 99",
            rating: "4.7",
            carImg: "/cars/kia-k5.png",
            description:
                "Modern design sedan with sleek exterior, cutting-edge technology, premium comfort features, and efficient performance. Perfect for style-conscious buyers seeking advanced features.",
            mileage: "20,000 km",
        },
        {
            id: 9,
            carName: "Chevrolet Tracker",
            yearOfProduction: "2022",
            color: "White",
            fuelType: "Benzine",
            model: "Tracker",
            price: "21,000 $",
            transmission: "Automatic",
            sellerName: "Chevrolet Center",
            sellerPhone: "+998 90 888 66 55",
            rating: "4.8",
            carImg: "/cars/chevrolet-tracker.png",
            description:
                "Compact crossover with modern styling, high ground clearance, advanced safety systems, and fuel-efficient engine. Ideal for urban driving and weekend trips.",
            mileage: "15,000 km",
        },
        {
            id: 10,
            carName: "Hyundai Sonata",
            yearOfProduction: "2021",
            color: "Silver",
            fuelType: "Benzine",
            model: "Sonata",
            price: "25,000 $",
            transmission: "Automatic",
            sellerName: "Hyundai Dealer",
            sellerPhone: "+998 97 444 33 22",
            rating: "4.2",
            carImg: "/cars/hyundai-sonata.png",
            description:
                "Spacious sedan with refined interior, advanced safety features, smooth automatic transmission, and excellent ride comfort. Suitable for long-distance driving and family trips.",
            mileage: "32,000 km",
        },
        {
            id: 11,
            carName: "Mercedes-Benz C-Class",
            yearOfProduction: "2019",
            color: "Red",
            fuelType: "Benzine",
            model: "C-Class",
            price: "45,000 $",
            transmission: "Automatic",
            sellerName: "Premium Auto",
            sellerPhone: "+998 99 111 22 33",
            rating: "4.6",
            carImg: "/cars/mercedes-benz-c-class-red.png",
            description:
                "Luxury sedan with elegant exterior, top-tier materials inside, advanced infotainment and safety systems, smooth driving experience, and strong performance. Ideal for luxury car enthusiasts.",
            mileage: "60,000 km",
        },
        {
            id: 12,
            carName: "Chevrolet Lacetti",
            yearOfProduction: "2020",
            color: "White",
            fuelType: "Benzine",
            model: "Lacetti",
            price: "12,500 $",
            transmission: "Automatic",
            sellerName: "GM Dealer",
            sellerPhone: "+998 90 333 44 55",
            rating: "3.9",
            carImg: "/cars/chevrolet-lacetti.png",
            description:
                "Affordable city sedan with compact design, efficient fuel consumption, easy maneuverability, comfortable seating, and reliable performance for daily commuting in urban areas.",
            mileage: "55,000 km",
        },
    ];

    const [visibleCount, setVisibleCount] = useState(6);

    const handleToggle = () => {
        if (visibleCount >= cars.length) {
            setVisibleCount(6);
        } else {
            setVisibleCount((prev) => Math.min(prev + 6, cars.length));
        }
    };

    const visibleCars = cars.slice(0, visibleCount);

    return (
        <div className="flex flex-col justify-center my-10 text-white">
            <h1 className="font-bold text-6xl text-center mt-10 mb-20">
                Recommended Cars
            </h1>
            <div className="flex flex-wrap gap-40 justify-between">
                {visibleCars.map((car) => (
                    <div
                        key={car.id}
                        className="bg-gray-800 rounded-2xl w-140 shadow-2xl cursor-pointer text-white shadow-white"
                    >
                        <Image
                            src={car.carImg}
                            alt={car.carName}
                            width={550}
                            height={150}
                        />
                        <div className="px-8 py-12 flex flex-col gap-6">
                            <h2 className="font-semibold text-4xl m-0">{car.carName}</h2>
                            <p className="font-normal text-[15px] text-justify">{car.description}</p>
                            <div className="flex items-center gap-3">
                                <Stars rating={car.rating} type="notFilled"/>
                                <span className="font-bold text-[20px]">{car.rating}</span>
                            </div>
                            <p className="text-[#7dd4ff] text-5xl font-bold">{car.price}</p>
                            <div className="flex gap-4 items-center">
                                <div className="flex items-center gap-1">
                                    <Image
                                        src="/icons/speedometer.svg"
                                        alt="Speedometer"
                                        width={20}
                                        height={20}
                                    />
                                    <span>{car.mileage}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Image
                                        src="/icons/calendar.svg"
                                        alt="Calendar"
                                        width={20}
                                        height={20}
                                    />
                                    <span>{car.yearOfProduction}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Image
                                        src="/icons/fuel.svg"
                                        alt="Fuel"
                                        width={20}
                                        height={20}
                                    />
                                    <span>{car.fuelType}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {cars.length > 6 && (
                <Button type={"primary"} onClick={handleToggle} className="w-max mx-auto" classNameWrapper="mx-auto my-20">
                    {visibleCount >= cars.length ? "Collapse" : "Show more"}
                </Button>
            )}
        </div>
    );
}
