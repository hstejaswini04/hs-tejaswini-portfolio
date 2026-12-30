
import { useEffect, useRef, useState } from 'react';

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';

import { projectMedia } from '../data/projectMedia';
import '../styles/projectGallery.css';

/* =================================
   CUSTOM MEDIA FOLDERS
================================= */

const mediaFolders = {
  connectflow: 'connectflow - Copy'
};

/* =================================
   GALLERY CONTENT
================================= */

function GalleryContent({ projectId, images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef(null);
  const previewButtonRef = useRef(null);

  const activeImage = images[activeIndex];

  function imagePath(image) {
    const folder = mediaFolders[projectId] || projectId;

    return `${import.meta.env.BASE_URL}images/projects/${encodeURIComponent(folder)}/${encodeURIComponent(image.file)}`;
  }

  function previousImage() {
    setActiveIndex(
      (current) =>
        (current - 1 + images.length) % images.length
    );
  }

  function nextImage() {
    setActiveIndex(
      (current) =>
        (current + 1) % images.length
    );
  }

  function openPreview() {
    dialogRef.current?.showModal();
  }

  function closePreview() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    function handleKeyboard(event) {
      if (!dialog?.open) return;

      if (event.key === 'ArrowLeft') {
        event.preventDefault();

        setActiveIndex(
          (current) =>
            (current - 1 + images.length) %
            images.length
        );
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();

        setActiveIndex(
          (current) =>
            (current + 1) % images.length
        );
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyboard
    );

    return () => {
      document.removeEventListener(
        'keydown',
        handleKeyboard
      );
    };
  }, [images.length]);

  return (
    <section
      className="project-gallery"
      aria-label="Project image gallery"
    >

      <div className="gallery-heading">

        <p className="detail-label">
          PROJECT SHOWCASE
        </p>

        <h4>Implementation in action.</h4>

        <p className="gallery-introduction">
          Explore project screenshots, technical
          workflows and experimental visualizations.
        </p>

      </div>

      <div className="gallery-container">

        <div className="gallery-main">

          <button
            type="button"
            ref={previewButtonRef}
            className="gallery-image-button"
            onClick={openPreview}
            aria-label={`Enlarge ${activeImage.title}`}
          >

            <img
              src={imagePath(activeImage)}
              alt={activeImage.title}
              className="gallery-main-image"
              loading="lazy"
            />

            <span className="gallery-expand">
              <Maximize2 size={17} />
              <span>Enlarge</span>
            </span>

          </button>

          {images.length > 1 && (
            <>

              <button
                type="button"
                className="gallery-arrow gallery-prev"
                onClick={previousImage}
                aria-label="Previous image"
              >
                <ChevronLeft size={23} />
              </button>

              <button
                type="button"
                className="gallery-arrow gallery-next"
                onClick={nextImage}
                aria-label="Next image"
              >
                <ChevronRight size={23} />
              </button>

            </>
          )}

        </div>

        <div
          className="gallery-caption"
          aria-live="polite"
        >

          <div className="gallery-caption-content">

            <h5>{activeImage.title}</h5>

            <p>{activeImage.description}</p>

          </div>

          <span className="gallery-counter">
            {String(activeIndex + 1).padStart(2, '0')}
            {' / '}
            {String(images.length).padStart(2, '0')}
          </span>

        </div>

        <div
          className="gallery-thumbnails"
          aria-label="Select project image"
        >

          {images.map((image, index) => (

            <button
              type="button"
              key={image.file}
              className={
                activeIndex === index
                  ? 'gallery-thumbnail active'
                  : 'gallery-thumbnail'
              }
              aria-pressed={activeIndex === index}
              aria-label={`Show ${image.title}`}
              onClick={() => setActiveIndex(index)}
            >

              <img
                src={imagePath(image)}
                alt=""
                loading="lazy"
              />

              <span>{image.title}</span>

            </button>

          ))}

        </div>

      </div>

      <p className="gallery-hint">
        Select a thumbnail or click the main image
        to explore it in detail.
      </p>

      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-label="Enlarged project image"
        onClose={() =>
          previewButtonRef.current?.focus()
        }
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePreview();
          }
        }}
      >

        <div className="gallery-lightbox">

          <div className="lightbox-header">

            <div>

              <h4>{activeImage.title}</h4>

              <p>
                {activeIndex + 1} of {images.length}
              </p>

            </div>

            <button
              type="button"
              className="lightbox-close"
              onClick={closePreview}
              aria-label="Close image preview"
            >
              <X size={25} />
            </button>

          </div>

          <div className="lightbox-image-area">

            {images.length > 1 && (
              <button
                type="button"
                className="lightbox-arrow lightbox-prev"
                onClick={previousImage}
                aria-label="Previous image"
              >
                <ChevronLeft size={28} />
              </button>
            )}

            <img
              src={imagePath(activeImage)}
              alt={activeImage.title}
              className="lightbox-image"
            />

            {images.length > 1 && (
              <button
                type="button"
                className="lightbox-arrow lightbox-next"
                onClick={nextImage}
                aria-label="Next image"
              >
                <ChevronRight size={28} />
              </button>
            )}

          </div>

          <div className="lightbox-footer">

            <p>{activeImage.description}</p>

            <span>
              Use arrow keys to navigate · Esc to close
            </span>

          </div>

        </div>

      </dialog>

    </section>
  );
}

/* =================================
   PROJECT GALLERY
================================= */

export default function ProjectGallery({ projectId }) {
  const images = projectMedia[projectId] || [];

  if (images.length === 0) {
    return null;
  }

  return (
    <GalleryContent
      key={projectId}
      projectId={projectId}
      images={images}
    />
  );
}
