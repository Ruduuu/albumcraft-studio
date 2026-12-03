import React, { useRef, useState, useCallback, useMemo } from 'react';
import { Upload, Search, Heart, Grid2X2, SortAsc, Image, X, Star } from 'lucide-react';
import { usePhotoStore } from '../../../../store/photoStore';
import { formatFileSize } from '../../../../utils/helpers';
import type { PhotoItem } from '../../../../types/album';

// ─── Photo Thumbnail Card ─────────────────────────────────────────────────────

interface PhotoCardProps {
  photo: PhotoItem;
  onToggleFavorite: (id: string) => void;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo, onToggleFavorite }) => {
  const [hovered, setHovered] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDragStart = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      setDragActive(true);
      const dragData = {
        id: photo.id,
        dataUrl: photo.dataUrl,
        thumbnailUrl: photo.thumbnailUrl,
        aspectRatio: photo.aspectRatio,
        name: photo.name,
      };
      e.dataTransfer.setData('application/json', JSON.stringify(dragData));
      e.dataTransfer.effectAllowed = 'copy';

      // Create drag image
      const ghost = document.createElement('div');
      ghost.style.cssText = `
        width: 80px; height: 60px;
        background: url(${photo.thumbnailUrl}) center/cover no-repeat;
        border-radius: 4px;
        border: 2px solid var(--gold, #d4af37);
        position: fixed; top: -1000px;
      `;
      document.body.appendChild(ghost);
      e.dataTransfer.setDragImage(ghost, 40, 30);
      setTimeout(() => document.body.removeChild(ghost), 0);
    },
    [photo]
  );

  const handleDragEnd = () => setDragActive(false);

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: 6,
        overflow: 'hidden',
        cursor: 'grab',
        aspectRatio: '4/3',
        background: 'var(--bg-primary)',
        border: `1.5px solid ${dragActive ? 'var(--gold)' : hovered ? 'var(--border-subtle)' : 'transparent'}`,
        transition: 'border-color 0.15s, transform 0.15s',
        transform: dragActive ? 'scale(0.95)' : hovered ? 'scale(1.02)' : 'scale(1)',
      }}
    >
      {/* Thumbnail */}
      {photo.thumbnailUrl ? (
        <img
          src={photo.thumbnailUrl}
          alt={photo.name}
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: dragActive ? 'brightness(0.7)' : 'none',
            transition: 'filter 0.15s',
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
          }}
        >
          <Image size={24} />
        </div>
      )}

      {/* Overlay on hover */}
      {hovered && !dragActive && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '6px',
          }}
        >
          <span
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,0.85)',
              fontWeight: 500,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {photo.name}
          </span>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)' }}>
            {photo.width}×{photo.height} · {formatFileSize(photo.fileSize)}
          </span>
        </div>
      )}

      {/* Favorite button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(photo.id);
        }}
        style={{
          position: 'absolute',
          top: 4,
          right: 4,
          width: 24,
          height: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          background: photo.isFavorite ? 'rgba(212,175,55,0.9)' : 'rgba(0,0,0,0.5)',
          border: 'none',
          cursor: 'pointer',
          opacity: hovered || photo.isFavorite ? 1 : 0,
          transition: 'opacity 0.15s, background 0.15s',
          padding: 0,
        }}
        title={photo.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Star
          size={12}
          fill={photo.isFavorite ? '#000' : 'none'}
          color={photo.isFavorite ? '#000' : '#fff'}
        />
      </button>

      {/* Orientation indicator */}
      {photo.orientation === 'portrait' && (
        <div
          style={{
            position: 'absolute',
            top: 4,
            left: 4,
            width: 6,
            height: 8,
            borderRadius: 1,
            background: 'rgba(255,255,255,0.4)',
          }}
        />
      )}
    </div>
  );
};

// ─── Photos Panel ─────────────────────────────────────────────────────────────

type SortKey = 'name' | 'date' | 'size';

export const PhotosPanel: React.FC = () => {
  const {
    photos,
    isImporting,
    importProgress,
    importPhotos,
    toggleFavorite,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filterFavorites,
    toggleFilterFavorites,
    getFilteredPhotos,
  } = usePhotoStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filteredPhotos = useMemo(() => getFilteredPhotos(), [
    photos,
    searchQuery,
    sortBy,
    filterFavorites,
    getFilteredPhotos,
  ]);

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files ?? []);
      if (files.length > 0) {
        await importPhotos(files);
      }
      // Reset input so same files can be re-selected
      e.target.value = '';
    },
    [importPhotos]
  );

  const handleDropZone = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files).filter((f) =>
        ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(f.type)
      );
      if (files.length > 0) {
        await importPhotos(files);
      }
    },
    [importPhotos]
  );

  const sortOptions: { value: SortKey; label: string }[] = [
    { value: 'date', label: 'Date' },
    { value: 'name', label: 'Name' },
    { value: 'size', label: 'Size' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Panel Header */}
      <div style={{ padding: '12px 12px 0' }}>
        {/* Import button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isImporting}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: '9px 0',
            borderRadius: 8,
            background: 'var(--gold)',
            color: '#000',
            fontWeight: 600,
            fontSize: 13,
            border: 'none',
            cursor: isImporting ? 'default' : 'pointer',
            opacity: isImporting ? 0.7 : 1,
            transition: 'opacity 0.15s',
            marginBottom: 10,
          }}
          onMouseEnter={(e) => !isImporting && ((e.currentTarget as HTMLButtonElement).style.opacity = '0.88')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = isImporting ? '0.7' : '1')}
        >
          <Upload size={15} />
          {isImporting ? 'Importing…' : 'Import Photos'}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          multiple
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        {/* Import progress */}
        {isImporting && (
          <div style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
              <span>Importing photos…</span>
              <span>{Math.round(importProgress * 100)}%</span>
            </div>
            <div
              style={{
                height: 4,
                background: 'var(--bg-primary)',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${importProgress * 100}%`,
                  background: 'var(--gold)',
                  borderRadius: 2,
                  transition: 'width 0.2s ease',
                }}
              />
            </div>
          </div>
        )}

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 8 }}>
          <Search
            size={14}
            style={{
              position: 'absolute',
              left: 9,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            placeholder="Search photos…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              height: 32,
              paddingLeft: 30,
              paddingRight: searchQuery ? 28 : 10,
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 6,
              color: 'var(--text-primary)',
              fontSize: 13,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: 6,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                display: 'flex',
                padding: 2,
              }}
            >
              <X size={12} />
            </button>
          )}
        </div>

        {/* Controls row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          {/* Sort */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
            <SortAsc size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              style={{
                flex: 1,
                height: 28,
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 5,
                color: 'var(--text-secondary)',
                fontSize: 12,
                padding: '0 6px',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          {/* Favorites filter */}
          <button
            onClick={toggleFilterFavorites}
            title={filterFavorites ? 'Show all photos' : 'Show favorites only'}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: 5,
              border: `1px solid ${filterFavorites ? 'var(--gold)' : 'var(--border-subtle)'}`,
              background: filterFavorites ? 'rgba(212,175,55,0.15)' : 'var(--bg-primary)',
              color: filterFavorites ? 'var(--gold)' : 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            <Heart size={13} fill={filterFavorites ? 'currentColor' : 'none'} />
          </button>

          {/* Grid view toggle */}
          <button
            onClick={() => setView((v) => (v === 'grid' ? 'list' : 'grid'))}
            title="Toggle view"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: 5,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-primary)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
            }}
          >
            <Grid2X2 size={13} />
          </button>
        </div>

        {/* Count */}
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
          {filteredPhotos.length} of {photos.length} photo{photos.length !== 1 ? 's' : ''}
          {filterFavorites && ' (favorites)'}
        </div>
      </div>

      {/* Photo Grid / List */}
      <div
        style={{ flex: 1, overflowY: 'auto', padding: '0 12px 12px' }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropZone}
      >
        {photos.length === 0 && !isImporting ? (
          /* Empty state */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              height: 220,
              border: '2px dashed var(--border-subtle)',
              borderRadius: 10,
              color: 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'border-color 0.15s',
            }}
            onClick={() => fileInputRef.current?.click()}
            onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--gold)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-subtle)')}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'rgba(212,175,55,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Image size={24} style={{ color: 'var(--gold)', opacity: 0.7 }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>
                No photos yet
              </p>
              <p style={{ margin: 0, fontSize: 12 }}>
                Click to import or drag & drop
              </p>
              <p style={{ margin: '4px 0 0', fontSize: 11 }}>
                JPEG · PNG · WebP
              </p>
            </div>
          </div>
        ) : filteredPhotos.length === 0 ? (
          /* No results for filter/search */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              height: 160,
              color: 'var(--text-muted)',
              fontSize: 13,
            }}
          >
            <Search size={24} style={{ opacity: 0.4 }} />
            <span>No photos match your search</span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 5,
                  color: 'var(--text-secondary)',
                  fontSize: 12,
                  padding: '4px 10px',
                  cursor: 'pointer',
                }}
              >
                Clear search
              </button>
            )}
          </div>
        ) : view === 'grid' ? (
          /* Grid layout */
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 6,
            }}
          >
            {filteredPhotos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          /* List layout */
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                draggable
                onDragStart={(e) => {
                  const dragData = {
                    id: photo.id,
                    dataUrl: photo.dataUrl,
                    thumbnailUrl: photo.thumbnailUrl,
                    aspectRatio: photo.aspectRatio,
                    name: photo.name,
                  };
                  e.dataTransfer.setData('application/json', JSON.stringify(dragData));
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 8px',
                  borderRadius: 6,
                  background: 'var(--bg-primary)',
                  border: '1px solid transparent',
                  cursor: 'grab',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-subtle)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = 'transparent')}
              >
                {/* Thumb */}
                <div
                  style={{
                    width: 40,
                    height: 30,
                    borderRadius: 4,
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: 'var(--bg-secondary)',
                  }}
                >
                  {photo.thumbnailUrl && (
                    <img
                      src={photo.thumbnailUrl}
                      alt={photo.name}
                      draggable={false}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  )}
                </div>
                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: 'var(--text-secondary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontWeight: 500,
                    }}
                  >
                    {photo.name}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {photo.width}×{photo.height} · {formatFileSize(photo.fileSize)}
                  </div>
                </div>
                {/* Favorite */}
                <button
                  onClick={() => toggleFavorite(photo.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: photo.isFavorite ? 'var(--gold)' : 'var(--text-muted)',
                    display: 'flex',
                    padding: 2,
                    flexShrink: 0,
                  }}
                >
                  <Star size={13} fill={photo.isFavorite ? 'currentColor' : 'none'} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotosPanel;
