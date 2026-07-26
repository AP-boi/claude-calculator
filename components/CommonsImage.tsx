"use client";

import React, { useState } from "react";
import Image from "next/image";
import manifestData from "@/data/images.manifest.json";
import { AttributionLine } from "./AttributionLine";

interface ManifestEntry {
  id: string;
  url: string;
  thumbUrl?: string;
  width: number;
  height: number;
  title: string;
  author: string;
  license: string;
  descriptionUrl: string;
}

const manifest = manifestData as unknown as Record<string, ManifestEntry>;

interface CommonsImageProps {
  imageId: string;
  alt?: string;
  priority?: boolean;
  showAttribution?: boolean;
  className?: string;
  aspectRatio?: string;
  sizes?: string;
}

export const CommonsImage: React.FC<CommonsImageProps> = ({
  imageId,
  alt,
  priority = false,
  showAttribution = true,
  className = "",
  aspectRatio = "16 / 10",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}) => {
  const [hasError, setHasError] = useState(false);
  const entry = manifest[imageId];

  if (!entry || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-indigoDusk border border-goldLeaf/30 text-marbleIvory/80 rounded-xl p-4 overflow-hidden ${className}`}
        style={{ aspectRatio }}
      >
        <span className="text-3xl mb-2">🏛️</span>
        <span className="text-sm font-display font-semibold text-center text-marigold">
          {entry?.title || alt || imageId}
        </span>
        <span className="text-xs text-marbleIvory/50 mt-1">Chalo Dekhe Bharat</span>
      </div>
    );
  }

  return (
    <div className={`relative group overflow-hidden ${className}`} style={{ aspectRatio }}>
      <Image
        src={entry.url}
        alt={alt || entry.title}
        width={entry.width}
        height={entry.height}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={() => setHasError(true)}
      />

      {showAttribution && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-indigoDusk/90 via-indigoDusk/50 to-transparent p-2.5 pt-6 opacity-90 group-hover:opacity-100 transition-opacity">
          <AttributionLine
            author={entry.author}
            license={entry.license}
            descriptionUrl={entry.descriptionUrl}
          />
        </div>
      )}
    </div>
  );
};
