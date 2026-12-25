import { useState, useEffect } from "react";
import { Project } from "@/utils/types.utils";
import { ExternalLink, Github, User, Building2, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Time each slide stays on screen before moving to the next
const SLIDE_INTERVAL_MS = 3500;

const ProjectCard = ({
  project,
  index,
  isVisible,
}: {
  project: Project;
  index: number;
  isVisible: boolean;
}) => {
  const images = project.images && project.images.length > 0 ? project.images : [project.image];
  const hasMultipleImages = images.length > 1;
  const [currentImage, setCurrentImage] = useState<number>(0);
  // Phone screenshots need a taller frame on small screens than desktop ones
  const [hasPortrait, setHasPortrait] = useState<boolean>(false);

  // Auto-play. The timer restarts whenever the slide changes,
  // so a manual click still gets the full interval.
  useEffect(() => {
    if (!isVisible || !hasMultipleImages) return;

    const timer = setTimeout(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [currentImage, isVisible, hasMultipleImages, images.length]);

  const goToPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (e: React.MouseEvent, slideIndex: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage(slideIndex);
  };

  return (
    <div
      className={`group bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-gray-200/50 hover:border-indigo-200 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
      style={{
        transitionDelay: `${300 + (index * 150)}ms`
      }}
    >
      <div
        className={`relative ${
          hasPortrait ? 'h-[27rem]' : 'h-72'
        } sm:h-[32rem] overflow-hidden bg-gradient-to-br from-gray-100 to-indigo-50 border-b border-gray-100`}
      >
        {/* Sliding track */}
        <div
          className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {images.map((src, slideIndex) => (
            // Padding keeps badges, arrows and dots off the screenshot
            <div key={src} className="w-full h-full flex-shrink-0 px-2 py-12 sm:px-14 sm:py-14">
              {/* Tap or click to open the full-size image */}
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={slideIndex === currentImage ? 0 : -1}
                className="relative block w-full h-full"
              >
                <Image
                  src={src}
                  alt={`${project.title} - screenshot ${slideIndex + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="eager"
                  className="object-contain drop-shadow-lg"
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalHeight > img.naturalWidth) setHasPortrait(true);
                  }}
                />
              </a>
            </div>
          ))}
        </div>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous image"
              className="hidden sm:block absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-200 hover:scale-110 shadow-lg cursor-pointer"
            >
              <ChevronLeft size={18} className="text-indigo-600" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next image"
              className="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-200 hover:scale-110 shadow-lg cursor-pointer"
            >
              <ChevronRight size={18} className="text-indigo-600" />
            </button>

            <div className="absolute bottom-4 right-4 z-20 flex space-x-1.5">
              {images.map((_, slideIndex) => (
                <button
                  key={slideIndex}
                  type="button"
                  onClick={(e) => goToSlide(e, slideIndex)}
                  aria-label={`Go to image ${slideIndex + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    slideIndex === currentImage
                      ? 'w-6 bg-indigo-600'
                      : 'w-2 bg-indigo-300 hover:bg-indigo-400'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-4 left-4 z-20">
          <div className={`flex items-center px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm transition-all duration-300 ${
            project.isPersonal
              ? 'bg-emerald-500/90 text-white border border-emerald-400/30'
              : 'bg-blue-500/90 text-white border border-blue-400/30'
          }`}>
            {project.isPersonal ? (
              <>
                <User size={12} className="mr-1" />
                Personal
              </>
            ) : (
              <>
                <Building2 size={12} className="mr-1" />
                Client
              </>
            )}
          </div>
        </div>

        <div className="absolute top-4 right-4 z-20 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          {project.link && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open project"
              className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-all duration-200 hover:scale-110 shadow-lg"
            >
              <ExternalLink size={16} className="text-indigo-600" />
            </Link>
          )}
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub repository"
              className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-all duration-200 hover:scale-110 shadow-lg"
            >
              <Github size={16} className="text-gray-700" />
            </Link>
          )}
        </div>

        <div className="absolute bottom-4 left-4 z-20">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {String(index + 1).padStart(2, '0')}
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
                {project.title}
              </h3>
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech: string, idx: number) => (
            <span
              key={idx}
              className="px-3 py-1 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 rounded-full text-sm font-medium border border-indigo-100 hover:border-indigo-200 hover:bg-indigo-100 transition-all duration-200 hover:scale-105"
              style={{
                animationDelay: `${400 + (index * 150) + (idx * 50)}ms`
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          {project.link && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link text-indigo-600 hover:text-indigo-800 font-semibold flex items-center transition-all duration-200"
            >
              View Project
              <ExternalLink size={16} className="ml-2 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-200" />
            </Link>
          )}

          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub repository"
              className="text-gray-600 hover:text-gray-800 transition-colors duration-200 hover:scale-110"
            >
              <Github size={20} />
            </Link>
          )}
        </div>

        <div className='mt-6 h-1 w-0 rounded-full group-hover:w-full transition-all duration-500 bg-gradient-to-r from-indigo-600 to-purple-600'></div>
      </div>
    </div>
  );
}

export default ProjectCard;