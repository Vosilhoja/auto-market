"use client"
import {useRef} from "react";
import ProfileIcon from "../../../../public/profile-icon.svg"
import Image from "next/image";
import Stars from "../../_components/common/Stars"
import Button from "../../_components/ui/Button";

interface Review {
    id: number;
    name: string;
    rating: string;
    comment: string;
    description: string;
}

export default function CustomerReviews() {
    const reviews: Review[] = [
        {
            id: 1,
            name: "John Doe",
            rating: "4.5",
            comment:
                "Great overall experience with this service. The car was clean, well maintained, and exactly as described. The purchase process was fast and transparent, without hidden issues. Staff responded quickly to questions and made everything clear. I would confidently recommend this platform to others.",
            description: "New user — very happy to purchase."
        },
        {
            id: 2,
            name: "Jane Smith",
            rating: "5",
            comment:
                "Absolutely outstanding experience from start to finish. Booking was effortless, communication was clear, and the vehicle was in perfect condition. Everything felt professional and well organized. This service exceeded my expectations in every aspect, and I will definitely use it again in the future.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 3,
            name: "Michael Johnson",
            rating: "4",
            comment:
                "Solid experience overall with a good selection of vehicles and helpful staff. The process was straightforward and easy to follow. While there is room for small improvements, the service delivered what was promised and met my expectations without any major issues.",
            description: "New user — happy to purchase."
        },
        {
            id: 4,
            name: "Emily Davis",
            rating: "5",
            comment:
                "Exceptional service quality and excellent customer support. Every step was clearly explained, and the vehicle exceeded my expectations in condition and comfort. The staff was attentive and professional throughout the process. One of the best experiences I’ve had using a car service.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 5,
            name: "Robert Brown",
            rating: " 3.5",
            comment:
                "The experience was generally okay. There was a small issue during the process, but it was handled fairly quickly by the staff. While not perfect, the service was reliable enough and the vehicle met basic expectations. With some improvements, this could be much better.",
            description: "New user — somewhat satisfied with the purchase."
        },
        {
            id: 6,
            name: "Olivia Wilson",
            rating: "4.8",
            comment:
                "Very positive experience overall. The car was clean, pricing was fair, and the staff was extremely helpful. Everything went smoothly without delays or confusion. It felt like a well-managed service that truly cares about customer satisfaction. I would gladly return again.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 7,
            name: "David Martinez",
            rating: "4",
            comment:
                "Reliable and efficient service with a clear pickup and return process. No unexpected issues appeared, and everything worked as described. While not extraordinary, it was a dependable experience that did exactly what I needed. I would consider using this service again.",
            description: "New user — happy to purchase."
        },
        {
            id: 8,
            name: "Sophia Anderson",
            rating: "5",
            comment:
                "Perfect experience from booking to completion. The process was smooth, communication was prompt, and the car quality was outstanding. Everything felt professional and well thought out. This service sets a high standard and easily deserves the highest rating possible.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 9,
            name: "Daniel Taylor",
            rating: "4.2",
            comment:
                "Good value for the price with a wide range of vehicles available. The booking process was simple and understandable. While there were no major problems, a few small improvements could enhance the experience. Overall, I am satisfied with what I received.",
            description: "New user — happy to purchase."
        },
        {
            id: 10,
            name: "Ava Thomas",
            rating: "4.7",
            comment:
                "Fast and efficient service with minimal waiting time. The car was in excellent condition and matched the description perfectly. Staff handled everything professionally and made the process stress-free. A very strong experience that I would confidently recommend to others.",
            description: "New user — very happy to purchase."
        },
        {
            id: 11,
            name: "Matthew Jackson",
            rating: "3.8",
            comment:
                "Decent experience overall, though communication could be improved. The vehicle itself was fine and performed as expected. Some delays in information caused minor inconvenience, but nothing critical. With better coordination, this service could become much more reliable.",
            description: "New user — somewhat satisfied with the purchase."
        },
        {
            id: 12,
            name: "Isabella White",
            rating: "5",
            comment:
                "Amazing experience with friendly staff and spotless vehicles. Everything was handled smoothly, from booking to final delivery. The service felt premium and customer-focused throughout. I was genuinely impressed and will definitely return for future bookings.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 13,
            name: "Liam Harris",
            rating: "4.6",
            comment:
                "Very smooth pickup and return process. The car was clean, fuel efficient, and comfortable to drive. Staff explained everything clearly and avoided unnecessary delays. Overall, this was a very pleasant experience that met all of my expectations.",
            description: "New user — very happy to purchase."
        },
        {
            id: 14,
            name: "Mia Robinson",
            rating: "4.9",
            comment:
                "Excellent service with highly responsive support and flexible booking options. Every question was answered quickly, and the entire process felt well organized. The vehicle quality was top-notch. This is a service I would confidently recommend to friends.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 15,
            name: "Noah Clark",
            rating: "4.1",
            comment:
                "Good overall experience despite a minor delay at pickup. The staff handled the situation professionally and offered compensation, which helped a lot. The vehicle itself was in good condition. Overall, the service was fair and met expectations.",
            description: "New user — happy to purchase."
        },
        {
            id: 16,
            name: "Emma Lewis",
            rating: "5",
            comment:
                "Outstanding experience with excellent service quality. The vehicle was in perfect condition, and the staff demonstrated a high level of professionalism. Everything went smoothly without any issues. This is exactly how a premium service should feel.",
            description: "New user — thrilled to purchase."
        },
        {
            id: 17,
            name: "Ethan Walker",
            rating: "3.9",
            comment:
                "Fair pricing and a decent fleet of vehicles. The overall service was acceptable, though the online booking experience could be improved. Nothing went wrong, but the process could be more user-friendly. Still, a reasonable experience overall.",
            description: "New user — somewhat satisfied with the purchase."
        },
        {
            id: 18,
            name: "Sophia Young",
            rating: "4.4",
            comment:
                "Friendly staff and clear instructions made the process easy to follow. The vehicle performed very well during a long trip and caused no problems. While there is always room for improvement, I am happy with the overall experience.",
            description: "New user — happy to purchase."
        }
    ];

    const ref = useRef<HTMLDivElement>(null);

    const move = (step: number) => {
        ref.current?.scrollBy({left: step, behavior: "smooth"});
    };


    return (
        <div className="w-full flex flex-col justify-center gap-10 my-20">
            <h3 className="text-white text-center text-4xl font-bold">Customer reviews</h3>
            <div className="flex gap-10 overflow-x-auto snap-x snap-mandatory text-white" ref={ref}>
                {reviews.map((review) => {
                    return (
                        <div key={review.id}
                             className="snap-center shrink-0 w-175 flex flex-col gap-5 h-100 p-10 rounded-2xl bg-gray-800">
                            <div className="flex items-center gap-5">
                                <Image src={ProfileIcon} alt={"Profile Icon"} width={60}/>
                                <div className="flex flex-col gap-2">
                                    <h4 className="text-2xl font-bold">{review.name}</h4>
                                    <h4 className="text-xl ">{review.description}</h4>
                                </div>
                            </div>
                            <div>
                                <Stars rating={review.rating} type="filled"/>
                            </div>
                            <p className="text-xl font-semibold leading-9">{review.comment}</p>
                        </div>
                    )
                })}
            </div>
            <div className="flex gap-5 mx-auto">
                <Button type="secondary" onClick={() => {
                    move(-300)
                }}>Back</Button>
                <Button type="secondary" onClick={() => {
                    move(300)
                }}>Forward</Button>
            </div>
        </div>
    );
};
