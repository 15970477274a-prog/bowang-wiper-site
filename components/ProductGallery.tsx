"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  productName: string;
};

/** Client-side product image gallery + lightbox (the only interactive part of
 * the product detail page; everything else is rendered on the server). */
export default function ProductGallery({ images, productName }: Props) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="product-image-box">
      <div className="gallery-main" onClick={() => setLightboxOpen(true)}>
        {images.length > 1 && (
          <button className="gallery-arrow prev" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg - 1 + images.length) % images.length); }}>&lsaquo;</button>
        )}
        <Image src={images[selectedImg]} alt={productName + " - image " + (selectedImg + 1)} width={800} height={600} sizes="(max-width: 768px) 100vw, 50vw" priority />
        {images.length > 1 && (
          <button className="gallery-arrow next" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg + 1) % images.length); }}>&rsaquo;</button>
        )}
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((url, i) => (
            <div key={i} className={"gallery-thumb" + (i === selectedImg ? " active" : "")} onClick={() => setSelectedImg(i)}>
              <Image src={url} alt={productName + " thumbnail " + (i + 1)} width={100} height={75} sizes="80px" />
            </div>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div className="gallery-overlay" onClick={() => setLightboxOpen(false)}>
          <button className="gallery-overlay-close" onClick={() => setLightboxOpen(false)}>&times;</button>
          {images.length > 1 && (
            <button className="gallery-overlay-arrow prev-lb" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg - 1 + images.length) % images.length); }}>&lsaquo;</button>
          )}
          <Image src={images[selectedImg]} alt={productName + " full view"} width={1200} height={900} style={{ maxWidth: "90vw", maxHeight: "80vh", width: "auto", height: "auto", objectFit: "contain", borderRadius: "12px" }} onClick={(e) => e.stopPropagation()} />
          {images.length > 1 && (
            <button className="gallery-overlay-arrow next-lb" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg + 1) % images.length); }}>&rsaquo;</button>
          )}
          <div className="gallery-overlay-counter">{selectedImg + 1} / {images.length}</div>
        </div>
      )}
    </div>
  );
}
