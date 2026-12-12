
import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db.js';

export default function Thumb({ imageId }) {
  const image = useLiveQuery(() => (imageId ? db.images.get(imageId) : undefined), [imageId]);
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (!image) return;
    const next = URL.createObjectURL(image.blob);
    setUrl(next);
    return () => URL.revokeObjectURL(next); // libère la mémoire
  }, [image]);
  return url ? <img className="thumb" src={url} alt="" /> : <div className="thumb" />;
}
