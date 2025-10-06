import DriverProfile from '../DriverProfile';

export default function DriverProfileExample() {
  return (
    <div className="p-6 max-w-md">
      <DriverProfile
        name="John Smith"
        rating={4.9}
        vehicle="Toyota Camry"
        plate="ABC 1234"
        eta={3}
      />
    </div>
  );
}
