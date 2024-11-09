'use client';

import { CARDLOCATION } from '@/assets/images';
import CustomImage from '../../elements/ImageWithPlaceholder';
import GoogleMapReact from 'google-map-react';
import { Location } from '../../types/location';

type LocationCardProps = {
  location: Location;
  isMap: boolean;
  isFullText: boolean;
};

const ChildMap = ({
  lat,
  lng,
  text,
}: {
  lat: number;
  lng: number;
  text: string;
}) => {
  return (
    <div className="pin-container">
      <div className="tooltip-content">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
          target="_blank"
          rel="noreferrer"
        >
          {text}
        </a>
      </div>
    </div>
  );
};

export default function LocationCard({
  location,
  isMap,
  isFullText,
}: LocationCardProps) {
  const defaultProps = {
    center: {
      lat: location?.lat,
      lng: location?.long,
    },
    zoom: 15,
  };
  if (isMap && location?.lat && location?.long) {
    return (
      <div className="map-outer-container">
        <div className="map-title">Location</div>
        {/* ToDo:- remove api key hardcoded from here */}
        <GoogleMapReact
          bootstrapURLKeys={{
            key: String(process.env.NEXT_PUBLIC_ADDRESS_AUTO_COMPLETE_APIKEY),
          }}
          defaultCenter={{
            lat: location.lat,
            lng: location.long,
          }}
          zoom={defaultProps.zoom}
        >
          <ChildMap
            lat={location?.long}
            lng={location?.long}
            text={(isFullText ? location.address : location.name) ?? ''}
          />
        </GoogleMapReact>
      </div>
    );
  }
  if (location?.lat && location?.long) {
    return (
      <div className="text-start">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${location?.lat},${location?.long}`}
          target="_blank"
          className="location"
          rel="noreferrer"
        >
          <CustomImage
            src={CARDLOCATION}
            alt="Close"
            width={30}
            height={30}
            className="icon"
          />
          <span>
            {isFullText ? (
              <>
                <b>{location.name}:</b> <br />
                {location.address}
              </>
            ) : (
              location.name
            )}
          </span>
        </a>
      </div>
    );
  }
  return (
    <div className="text-start">
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${
          location?.lat
            ? location?.lat + ',' + location.long
            : location?.address || ''
        }`}
        target="_blank"
        className="location"
        rel="noreferrer"
      >
        <CustomImage
          src={CARDLOCATION}
          alt="Close"
          width={30}
          height={30}
          className="icon"
        />
        <span>{isFullText ? location?.address : location?.name}</span>
      </a>
    </div>
  );
}
