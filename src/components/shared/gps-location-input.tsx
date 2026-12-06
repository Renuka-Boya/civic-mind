/**
 * @file src/components/shared/gps-location-input.tsx
 * @description GPS geolocation and reverse-geocoded address input component.
 * Provides browser GPS detection with Google Geocoding fallback and manual coordinate/address entry.
 */

"use client";

import React, { useState } from "react";
import { LocationService } from "@/services/location/location.service";
import { ReportLocation } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, LocateFixed } from "lucide-react";

interface GpsLocationInputProps {
  initialLocation?: ReportLocation | null;
  onLocationChange: (location: ReportLocation) => void;
  disabled?: boolean;
}

export function GpsLocationInput({
  initialLocation,
  onLocationChange,
  disabled = false,
}: GpsLocationInputProps) {
  const [formattedAddress, setFormattedAddress] = useState(
    initialLocation?.formattedAddress || ""
  );
  const [latitude, setLatitude] = useState<number>(initialLocation?.latitude || 0);
  const [longitude, setLongitude] = useState<number>(initialLocation?.longitude || 0);
  const [baseLocation, setBaseLocation] = useState<ReportLocation | null>(
    initialLocation || null
  );
  const [isLocating, setIsLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  const emitLocation = (
    address: string,
    lat: number,
    lng: number,
    resolved?: ReportLocation | null
  ) => {
    const next: ReportLocation = {
      ...(resolved || {}),
      latitude: Number.isFinite(lat) ? lat : 0,
      longitude: Number.isFinite(lng) ? lng : 0,
      formattedAddress: address,
    };
    onLocationChange(next);
  };

  const handleDetectGps = async () => {
    setIsLocating(true);
    setLocError(null);
    try {
      const coords = await LocationService.getCurrentLocation();
      const resolved = await LocationService.reverseGeocode(coords.latitude, coords.longitude);
      setLatitude(resolved.latitude);
      setLongitude(resolved.longitude);
      setFormattedAddress(resolved.formattedAddress);
      setBaseLocation(resolved);
      onLocationChange(resolved);
    } catch (err) {
      setLocError(
        err instanceof Error ? err.message : "Unable to detect GPS coordinates."
      );
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-blue-500" />
          Detect device GPS or enter address manually
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleDetectGps}
          isLoading={isLocating}
          disabled={disabled || isLocating}
          className="gap-1.5"
        >
          <LocateFixed className="w-3.5 h-3.5" />
          Auto-Detect GPS
        </Button>
      </div>

      {locError && (
        <span className="text-xs text-destructive font-medium" role="alert">
          {locError}
        </span>
      )}

      <Input
        label="Location / Street Address"
        placeholder="e.g. Near 5th Avenue & Main Road, Hyderabad"
        value={formattedAddress}
        disabled={disabled}
        onChange={(e) => {
          const addr = e.target.value;
          setFormattedAddress(addr);
          emitLocation(addr, latitude, longitude, baseLocation);
        }}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Latitude"
          type="number"
          step="any"
          placeholder="17.3850"
          value={latitude || ""}
          disabled={disabled}
          onChange={(e) => {
            const val = parseFloat(e.target.value) || 0;
            setLatitude(val);
            emitLocation(formattedAddress, val, longitude, baseLocation);
          }}
        />
        <Input
          label="Longitude"
          type="number"
          step="any"
          placeholder="78.4867"
          value={longitude || ""}
          disabled={disabled}
          onChange={(e) => {
            const val = parseFloat(e.target.value) || 0;
            setLongitude(val);
            emitLocation(formattedAddress, latitude, val, baseLocation);
          }}
        />
      </div>
    </div>
  );
}

export default GpsLocationInput;
