"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ title, description, image, link }: {
  title: string;
  description?: string;
  image: string;
  link?: string;
}) {
  return (
    <div className={`relative overflow-hidden group ${link ? '' : 'opacity-50'}`}>
      <Link href={link || '#'} className={`block ${!link ? 'pointer-events-none' : ''}`}>
        <div className="relative h-[350px] w-full overflow-hidden rounded-lg shadow-xl transition-shadow duration-300 group-hover:shadow-2xl group-hover:shadow-primary/20">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="mt-4">
        <h3 className="text-md md:text-xl font-bold">{title}</h3>
        {description && (
          <p className="text-muted-foreground md:mt-1 mb-3">
            {description}
          </p>
        )}
        {link && <Link href={link} className="flex items-center text-sm uppercase hover:text-red-700 max-w-fit group/link transition-colors">
          <p className="text-xs md:text-md">KNOW MORE</p>
          <svg className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>}
      </div>
    </div>
  );
} 