import React from 'react';

import Hero from './Hero';
import RecommendedCars from "./RecommendedСars";
import AffiliatedBrands from "./AffiliatedBrands";
import HowItWorks from "./HowItWorks";
import CustomerReviews from "./CustomerReviews";

export default function Home () {
    return (
        <div>
            <Hero/>
            <RecommendedCars/>
            <AffiliatedBrands/>
            <HowItWorks/>
            <CustomerReviews/>
        </div>
    );
};