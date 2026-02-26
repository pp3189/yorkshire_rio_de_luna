import { useState, useRef } from 'react';
import ReactCrop, { type Crop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import imageCompression from 'browser-image-compression';

interface ImageUploaderProps {
  onUpload: (base64: string) => void;
}

export default function ImageUploader({ onUpload }: ImageUploaderProps) {
  const [imgSrc, setImgSrc] = useState('');
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<Crop>();
  const imgRef = useRef<HTMLImageElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCrop(undefined); // Makes crop preview update between images
      const reader = new FileReader();
      reader.addEventListener('load', () =>
        setImgSrc(reader.result?.toString() || ''),
      );
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (completedCrop && imgRef.current) {
      const croppedImageUrl = await getCroppedImg(
        imgRef.current,
        completedCrop,
        'newFile.jpeg'
      );
      onUpload(croppedImageUrl);
      setImgSrc('');
    }
  };

  return (
    <div className="space-y-4">
      <input type="file" accept="image/*" onChange={onSelectFile} className="hidden" ref={fileInputRef} />
      <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg">Seleccionar Imagen</button>
      {imgSrc && (
        <div className="mt-4">
          <ReactCrop crop={crop} onChange={c => setCrop(c)} onComplete={c => setCompletedCrop(c)}>
            <img ref={imgRef} src={imgSrc} />
          </ReactCrop>
          <button onClick={handleUpload} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Recortar y Subir</button>
        </div>
      )}
    </div>
  );
}

function getCroppedImg(image: HTMLImageElement, crop: Crop, fileName: string): Promise<string> {
  const canvas = document.createElement('canvas');
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  canvas.width = crop.width;
  canvas.height = crop.height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width,
      crop.height
    );
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error('Canvas is empty'));
        return;
      }
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };
      try {
        const compressedFile = await imageCompression(new File([blob], fileName, { type: 'image/jpeg' }), options);
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.readAsDataURL(compressedFile);
      } catch (error) {
        reject(error);
      }
    }, 'image/jpeg');
  });
}
