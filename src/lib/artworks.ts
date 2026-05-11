import csvText from '../../public/data/artworks.csv?raw';

export type Artwork = {
  title: string;
  image: string;
  category: 'portraits' | 'still-life' | 'miniatures';
  medium: string;
  size: string;
  year: string;
  status: 'available' | 'sold' | string;
  price: string;
  featured: boolean;
  visible: boolean;
};

const parseBoolean = (value: string) => value.trim().toUpperCase() === 'TRUE';

const parseCsv = (csv: string): Artwork[] => {
  const [headerLine, ...lines] = csv.trim().split(/\r?\n/);
  const headers = headerLine.split(',');

  return lines.map((line) => {
    const values = line.split(',');
    const row = Object.fromEntries(headers.map((header, index) => [header, values[index] ?? '']));

    return {
      title: row.title,
      image: row.image,
      category: row.category as Artwork['category'],
      medium: row.medium,
      size: row.size,
      year: row.year,
      status: row.status,
      price: row.price,
      featured: parseBoolean(row.featured),
      visible: parseBoolean(row.visible)
    };
  });
};

export const artworks = parseCsv(csvText).filter((artwork) => artwork.visible);

export const getArtworksByCategory = (category: Artwork['category']) =>
  artworks.filter((artwork) => artwork.category === category);

export const getFeaturedArtworks = () => artworks.filter((artwork) => artwork.featured);

export const getShopArtworks = () =>
  artworks.filter((artwork) => artwork.status === 'available');
