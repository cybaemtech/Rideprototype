import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";

interface LocationInputProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  testId?: string;
}

export default function LocationInput({ placeholder, value, onChange, testId }: LocationInputProps) {
  return (
    <div className="relative">
      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-11 h-12 text-base"
        data-testid={testId}
      />
    </div>
  );
}
