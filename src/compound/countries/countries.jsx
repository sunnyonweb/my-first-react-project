import React, { use, useState } from 'react';
import Country from '../country/country';
import './countries.css'

const Countries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) => {
        console.log(country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countries);

    return (
        <div> 
            <h1>The Countries: {countries.length}</h1>
            <h2>Total Country Visited: {visitedCountries.length} </h2>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3.cca3}>
                        
                         {country.name.common}</li>)
                }
            </ol>
            <div className='countries'>
                {
                countries.map(country =><Country
                  key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries}>
                </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;