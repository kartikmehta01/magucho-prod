import { useEffect, useState } from 'react';

import { SearchableOptionProps } from '@/components/SearchableSelect';
import { cities } from 'constants/companyAddressData';
import { states as stateOptions } from 'constants/companyAddressData';

const useCityPincode = () => {
  const [state, setState] = useState('');
  const [city, setCity] = useState<string>();
  const [citiesOptions, setCitiesOptions] = useState<SearchableOptionProps[]>(
    [],
  );

  useEffect(() => {
    // Fetch cities data based on the selected state
    const fetchCities = async (state: string) => {
      try {
        // Replace this with your actual API endpoint for fetching cities based on the state
        // const response = await fetch(`/api/cities?state=${state}`);
        const data = cities[state];
        setCitiesOptions([
          {
            label: 'Select City',
            value: '',
            isDisabled: true,
          },
          ...data,
        ]);
        setCity('');
      } catch (error) {
        console.error('Error fetching cities:', error);
      }
    };

    // Check if the state is set before fetching cities
    if (state) {
      fetchCities(state);
    } else {
      // Reset cities if the state is not set
      setCitiesOptions([
        {
          label: 'Select City',
          value: '',
          isDisabled: true,
        },
      ]);
    }

    // Check if the city is set before fetching pincodes
  }, [state]);

  return { citiesOptions, state, stateOptions, setState, setCity, city };
};

export default useCityPincode;
