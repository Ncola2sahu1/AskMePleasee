
import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import {
  X,
  Camera,
  MapPin,
  Navigation,
  Loader2,
  Sparkles,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

interface PhotoGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PhotoSpot {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  image: string | null;
  photographer: string | null;
  sourceUrl: string | null;
  bestFor: string[];
  directionsUrl: string;
}

interface Pose {
  title: string;
  description: string;
  bestFor: string;
}

interface PhotoGuide {
  location: {
    name: string;
    city: string;
    latitude: number;
    longitude: number;
  };
  currentPhoto: {
    url: string;
    photographer: string | null;
    sourceUrl: string | null;
  } | null;
  photoSpots: PhotoSpot[];
  poses: Pose[];
}

type LocationStatus =
  | "idle"
  | "locating"
  | "loading"
  | "success"
  | "error";

export const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [guide, setGuide] = useState<PhotoGuide | null>(null);
  const [status, setStatus] = useState<LocationStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const fetchPhotoGuide = () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setErrorMessage(
        "Location services are not supported by this browser."
      );
      return;
    }

    setStatus("locating");
    setErrorMessage("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          setStatus("loading");

          const response = await fetch(
            `${API_BASE_URL}/api/photo-guide?lat=${latitude}&lon=${longitude}`
          );

          const data = await response.json();

          if (!response.ok || !data.success) {
            throw new Error(
              data.message || "Unable to create photo guide."
            );
          }

          setGuide(data);
          setStatus("success");
        } catch (error) {
          console.error("Photo guide error:", error);

          setStatus("error");
          setErrorMessage(
            "Couldn't load nearby photo spots. Please try again."
          );
        }
      },
      (error) => {
        console.error("Location error:", error);

        setStatus("error");

        if (error.code === error.PERMISSION_DENIED) {
          setErrorMessage(
            "Location permission was denied. Please allow location access."
          );
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setErrorMessage(
            "Your current location could not be determined."
          );
        } else {
          setErrorMessage(
            "Location request timed out. Please try again."
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    setGuide(null);
    fetchPhotoGuide();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-5">
      <div className="relative flex w-full max-w-4xl max-h-[94vh] flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl">

        {/* HEADER */}
        <div className="shrink-0 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <Camera className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  AI Photo Guide
                </h3>

                <p className="text-xs text-slate-500">
                  Find the best photo spots around you
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7">

          {/* LOADING */}
          {(status === "locating" || status === "loading") && (
            <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>

              <h4 className="text-xl font-bold text-slate-900">
                {status === "locating"
                  ? "Finding your location..."
                  : "Finding photo spots near you..."}
              </h4>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                We're checking your location and finding nearby places
                with photo inspiration.
              </p>
            </div>
          )}

          {/* ERROR */}
          {status === "error" && (
            <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <MapPin className="h-8 w-8" />
              </div>

              <h4 className="text-xl font-bold text-slate-900">
                Location needed
              </h4>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                {errorMessage}
              </p>

              <button
                onClick={fetchPhotoGuide}
                className="mt-5 flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
              >
                <RefreshCw className="h-4 w-4" />
                Try Again
              </button>
            </div>
          )}

          {/* SUCCESS */}
          {status === "success" && guide && (
            <div className="space-y-6">

              {/* LOCATION CARD */}
              <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-sky-600">
                        You're here
                      </p>

                      <h4 className="mt-0.5 text-lg font-bold text-slate-900">
                        {guide.location.name}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {guide.location.city}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={fetchPhotoGuide}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm transition hover:text-sky-600"
                    title="Refresh location"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* CURRENT LOCATION PHOTO */}
              {guide.currentPhoto && (
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <h4 className="font-bold text-slate-900">
                      Photo Inspiration Here
                    </h4>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl bg-slate-100">
                    <img
                      src={guide.currentPhoto.url}
                      alt={guide.location.name}
                      className="h-52 w-full object-cover sm:h-64"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                      <p className="text-sm font-semibold text-white">
                        {guide.location.name}
                      </p>

                      {guide.currentPhoto.photographer && (
                        <p className="mt-1 text-[10px] text-white/70">
                          Photo by {guide.currentPhoto.photographer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* NEARBY SPOTS */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900">
                      Best Photo Spots Nearby
                    </h4>

                    <p className="text-xs text-slate-500">
                      Places worth checking out around you
                    </p>
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500">
                    Within 5 km
                  </span>
                </div>

                {guide.photoSpots.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center">
                    <Camera className="mx-auto h-8 w-8 text-slate-300" />

                    <p className="mt-2 text-sm font-semibold text-slate-700">
                      No nearby photo spots found
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Try refreshing your location.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {guide.photoSpots.map((spot) => (
                      <div
                        key={spot.id}
                        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                      >
                        {spot.image ? (
                          <img
                            src={spot.image}
                            alt={spot.name}
                            className="h-40 w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="flex h-40 items-center justify-center bg-slate-100">
                            <Camera className="h-8 w-8 text-slate-300" />
                          </div>
                        )}

                        <div className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h5 className="font-bold text-slate-900">
                                {spot.name}
                              </h5>

                              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                <MapPin className="h-3 w-3" />
                                {spot.distanceKm} km away
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {spot.bestFor.map((item) => (
                              <span
                                key={item}
                                className="rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-semibold text-sky-700"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <a
                            href={spot.directionsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-sky-700"
                          >
                            <Navigation className="h-3.5 w-3.5" />
                            Get Directions
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* POSES */}
              <div>
                <div className="mb-3">
                  <h4 className="font-bold text-slate-900">
                    🤳 Recommended Poses
                  </h4>

                  <p className="text-xs text-slate-500">
                    Simple poses that work well at your location
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {guide.poses.map((pose) => (
                    <div
                      key={pose.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wide text-sky-600">
                        {pose.bestFor}
                      </span>

                      <h5 className="mt-2 font-bold text-slate-900">
                        {pose.title}
                      </h5>

                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        {pose.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};