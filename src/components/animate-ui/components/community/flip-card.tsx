'use client';

import { easeOut, motion } from 'motion/react';
import * as React from 'react';
import { FaLinkedin as Linkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

export interface FlipCardData {
  name: string;
  username?: string;
  image: string;
  bio: string;
  description?: string;
  stats?: {
    following: number;
    followers: number;
    posts?: number;
  };
  socialLinks?: {
    linkedin?: string;
    gmail?: string;
  };
}

interface FlipCardProps {
  data: FlipCardData;
}

export function FlipCard({ data }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  const isTouchDevice =
    typeof window !== 'undefined' && 'ontouchstart' in window;

  const handleClick = () => {
    if (isTouchDevice) setIsFlipped(!isFlipped);
  };

  const handleMouseEnter = () => {
    if (!isTouchDevice) setIsFlipped(true);
  };

  const handleMouseLeave = () => {
    if (!isTouchDevice) setIsFlipped(false);
  };

  const cardVariants = {
    front: { rotateY: 0, transition: { duration: 0.5, ease: easeOut } },
    back: { rotateY: 180, transition: { duration: 0.5, ease: easeOut } },
  };

  return (
    <div
      className="mt-2 relative w-60 h-90 md:w-80 md:h-110 perspective-1000 cursor-pointer mx-auto"
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* FRONT: Profile */}
      <motion.div
        className="absolute inset-0 backface-hidden rounded-md overflow-hidden"
        animate={isFlipped ? 'back' : 'front'}
        variants={cardVariants}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Full Card Image */}
        <img
          src={data.image}
          alt={data.name}
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        {/* Name & Designation with Glass Effect */}
        <div className="absolute bottom-0 left-0 w-full bg-black/40 backdrop-blur-md p-5 text-center">
          <h3 className="text-lg md:text-xl font-bold text-white">
            {data.name}
          </h3>
          <p className="text-sm text-gray-200">
            {data.bio}
          </p>
        </div>
      </motion.div>

      {/* BACK: Bio + Stats + Socials */}
      <motion.div
        className="absolute inset-0 backface-hidden rounded-md border-2 border-foreground/20 px-4 py-6 flex flex-col justify-between items-center gap-y-3 bg-gradient-to-tr from-muted via-background to-muted "
        initial={{ rotateY: 180 }}
        animate={isFlipped ? 'front' : 'back'}
        variants={cardVariants}
        style={{ transformStyle: 'preserve-3d', rotateY: 180 }}
      >
        <div className="text-center">
          <p className="text-xs md:text-sm font-semibold text-foreground">
            {data.bio}
          </p>
        </div>

        {/* Description - Scrollable */}
        {data.description && (
          <div className="flex-1 w-full overflow-y-auto px-2 py-2 max-h-32 md:max-h-90">
            <p className="text-xs md:text-base text-muted-foreground text-justify leading-relaxed">
              {data.description}
            </p>
          </div>
        )}

        <div className="px-6 flex items-center justify-between w-full">
          {data.stats && (
            <>
              <div>
                <p className="text-base font-bold">{data.stats.following}</p>
                <p className="text-xs text-muted-foreground">Following</p>
              </div>
              <div>
                <p className="text-base font-bold">{data.stats.followers}</p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              {data.stats.posts && (
                <div>
                  <p className="text-base font-bold">{data.stats.posts}</p>
                  <p className="text-xs text-muted-foreground">Posts</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center justify-center gap-4">
          {data.socialLinks?.linkedin && (
            <a
              href={data.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform text-foreground"
            >
              <Linkedin size={22} />
            </a>
          )}
          {data.socialLinks?.gmail ? (
            <a
              href={`mailto:${data.socialLinks.gmail}`}
              className="hover:scale-110 transition-transform text-foreground"
            >
              <SiGmail size={22} />
            </a>
          ) : (
            <span className="text-muted-foreground/50 cursor-default">
              <SiGmail size={22} />
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
