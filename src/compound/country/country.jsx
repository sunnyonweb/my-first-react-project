import React, { useState } from 'react';
import Countries from '../countries/countries';
import './country.css'


const Country = ({country, handleVisitedCountries}) => {
    const [visited, setVisited] = useState(false);
    // console.log(country);

    const handlevisited = () => {
         
        setVisited(!visited);
        // console.log('clicked');
        handleVisitedCountries(country);
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img  src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} </p>
            <button onClick={handlevisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        </div>
    );
};

export default Country;