import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Calendar, Image } from 'lucide-react';
import { galleryImages } from "../data/mockData";


export default function Gallery() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {galleryImages.map((url, index) => (
        <img key={index} src={url} alt="Galeria" className="rounded-lg shadow" />
      ))}
    </div>
    );
  }

export function Gallery() {
  const { currentTheme, albums } = useApp();
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);

  const selectedAlbumData = selectedAlbum ? albums.find(album => album.id === selectedAlbum) : null;

  if (selectedAlbumData) {
    return (
      <div className="space-y-8">
        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <button
            onClick={() => setSelectedAlbum(null)}
            className={`${currentTheme.colors.textSecondary} hover:${currentTheme.colors.text} mb-4 transition-colors duration-200`}
          >
            ← Voltar aos álbuns
          </button>
          <h2 className={`text-2xl font-bold ${currentTheme.colors.text} mb-2`}>{selectedAlbumData.name}</h2>
          <p className={`${currentTheme.colors.textSecondary} mb-4`}>{selectedAlbumData.description}</p>
          <div className={`flex items-center space-x-2 ${currentTheme.colors.textSecondary}`}>
            <Calendar size={16} />
            <span className="text-sm">{new Date(selectedAlbumData.date).toLocaleDateString('pt-BR')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedAlbumData.photos.map((photo) => (
            <div key={photo.id} className={`${currentTheme.colors.glass} rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}>
              <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className={`font-semibold ${currentTheme.colors.text} mb-2`}>{photo.title}</h3>
                <p className={`text-sm ${currentTheme.colors.textSecondary}`}>{new Date(photo.date).toLocaleDateString('pt-BR')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
        <h2 className={`text-2xl font-bold ${currentTheme.colors.text} mb-2`}>Galeria de Fotos</h2>
        <p className={currentTheme.colors.textSecondary}>Momentos especiais da seleção Lions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((album) => (
          <div
            key={album.id}
            className={`${currentTheme.colors.glass} rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
            onClick={() => setSelectedAlbum(album.id)}
          >
            <div className="aspect-w-16 aspect-h-12 bg-gray-200">
              <img
                src={album.coverPhoto}
                alt={album.name}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-2`}>{album.name}</h3>
              <p className={`${currentTheme.colors.textSecondary} mb-4`}>{album.description}</p>
              <div className="flex items-center justify-between">
                <div className={`flex items-center space-x-2 ${currentTheme.colors.textSecondary}`}>
                  <Calendar size={16} />
                  <span className="text-sm">{new Date(album.date).toLocaleDateString('pt-BR')}</span>
                </div>
                <div className={`flex items-center space-x-2 ${currentTheme.colors.textSecondary}`}>
                  <Image size={16} />
                  <span className="text-sm">{album.photos.length} fotos</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}