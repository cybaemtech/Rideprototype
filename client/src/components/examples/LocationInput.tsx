import { useState } from 'react';
import LocationInput from '../LocationInput';

export default function LocationInputExample() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  return (
    <div className="p-6 space-y-4 max-w-md">
      <LocationInput 
        placeholder="Enter pickup location" 
        value={pickup}
        onChange={setPickup}
        testId="input-pickup"
      />
      <LocationInput 
        placeholder="Enter drop-off location" 
        value={dropoff}
        onChange={setDropoff}
        testId="input-dropoff"
      />
    </div>
  );
}
