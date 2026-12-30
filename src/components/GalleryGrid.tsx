export default function GalleryGrid() {
  const photos = [
    { filename: 'highEnergy.jpg', alt: 'Satin Love Orchestra vocalists dancing in white stage costumes' },
    { filename: 'shelleyHilton.jpg', alt: 'A packed dance floor under concert lights at a Satin Love Orchestra show' },
    { filename: 'vancouver.jpg', alt: 'Satin Love Orchestra performing on an outdoor stage' },
    { filename: 'calDisco.jpg', alt: 'Satin Love Orchestra bassist playing under colorful stage lights' },
    { filename: 'calMat.jpg', alt: 'Satin Love Orchestra vocalist and bassist sharing the stage' },
    { filename: 'drums.jpg', alt: 'Satin Love Orchestra drummer performing behind the cymbals' },
    { filename: 'emeraldPark.jpg', alt: 'Satin Love Orchestra singer greeting the crowd at an outdoor park concert' },
    { filename: 'fly.jpg', alt: 'Satin Love Orchestra band members posing outdoors in white and silver outfits' },
    { filename: 'joe.jpg', alt: 'Satin Love Orchestra guitarist performing in a white top hat' },
    { filename: 'keys.jpg', alt: 'Satin Love Orchestra keyboard player at an outdoor concert' },
    { filename: 'new years.jpg', alt: 'Satin Love Orchestra drummer in front of a Happy New Year 2025 backdrop' },
    { filename: 'horns.jpg', alt: 'Satin Love Orchestra horn section playing under blue stage lights' },
    { filename: 'newyears2.jpg', alt: 'Satin Love Orchestra vocalist pointing toward the audience' },
    { filename: 'percussion.jpg', alt: 'View from the percussion section toward the Satin Love Orchestra audience' },
    { filename: 'ymcaFinale.jpg', alt: 'Satin Love Orchestra leading the crowd in raised-arm dance moves' },
    { filename: 'ross.jpg', alt: 'Satin Love Orchestra saxophonist performing under red lights' },
    { filename: 'singers.jpg', alt: 'Satin Love Orchestra vocalists singing together on stage' },
    { filename: 'tacobell.jpg', alt: 'Satin Love Orchestra facing the crowd beneath a disco ball' },
    { filename: 'together.jpg', alt: 'Satin Love Orchestra performers smiling from the stage toward a full dance floor' },
    { filename: 'valleyriverInn.jpg', alt: 'Satin Love Orchestra vocalist singing beneath yellow and purple stage lights' },
    { filename: 'redTie.jpg', alt: 'Satin Love Orchestra group portrait in black and white with a red tie' },
  ];

  const photoBasePath = `${import.meta.env.BASE_URL}images/gallery/`;

  return (
    <div>
      <section>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-8 space-y-4 sm:space-y-8">
          {photos.map(({ filename, alt }, i) => (
            <div key={i} className="relative group overflow-hidden rounded-3xl shadow-2xl border border-white/10">
              <img
                src={`${photoBasePath}${filename.replace(/ /g, '%20')}`}
                alt={alt}
                className="gallery-image w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
