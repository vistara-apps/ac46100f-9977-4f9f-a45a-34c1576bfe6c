'use client';

import { useState } from 'react';
import { Plus, Lock, Unlock, Share2, Trash2, Edit3 } from 'lucide-react';
import { Collection } from '@/lib/types';

interface VaultDrawerProps {
  collections: Collection[];
  onCreateCollection: (name: string, isPrivate: boolean) => Promise<void>;
  onUpdateCollection: (id: string, updates: Partial<Collection>) => Promise<void>;
  onDeleteCollection: (id: string) => Promise<void>;
}

export function VaultDrawer({
  collections,
  onCreateCollection,
  onUpdateCollection,
  onDeleteCollection
}: VaultDrawerProps) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [newCollectionPrivate, setNewCollectionPrivate] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleCreate = async () => {
    if (!newCollectionName.trim()) return;

    await onCreateCollection(newCollectionName.trim(), newCollectionPrivate);
    setNewCollectionName('');
    setNewCollectionPrivate(false);
    setShowCreateForm(false);
  };

  const handleEdit = (collection: Collection) => {
    setEditingId(collection.id);
    setEditName(collection.name);
  };

  const handleSaveEdit = async (id: string) => {
    if (!editName.trim()) return;

    await onUpdateCollection(id, { name: editName.trim() });
    setEditingId(null);
    setEditName('');
  };

  const handleShare = async (collection: Collection) => {
    // Generate shareable link (would integrate with Farcaster in production)
    const shareUrl = `${window.location.origin}/shared/${collection.id}`;
    await navigator.clipboard.writeText(shareUrl);
    alert('Share link copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Create New Collection */}
      <div className="glass-card p-6">
        {!showCreateForm ? (
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create New Collection
          </button>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Collection Name</label>
              <input
                type="text"
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                className="search-bar w-full"
                placeholder="Enter collection name..."
                onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="private"
                checked={newCollectionPrivate}
                onChange={(e) => setNewCollectionPrivate(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="private" className="text-sm">
                Make this collection private
              </label>
            </div>

            <div className="flex gap-2">
              <button onClick={handleCreate} className="btn-primary">
                Create Collection
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setNewCollectionName('');
                  setNewCollectionPrivate(false);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Collections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((collection) => (
          <div key={collection.id} className="glass-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                {editingId === collection.id ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="search-bar flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(collection.id)}
                    />
                    <button
                      onClick={() => handleSaveEdit(collection.id)}
                      className="btn-primary text-sm px-3 py-1"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <h3 className="text-lg font-semibold">{collection.name}</h3>
                )}
              </div>

              <div className="flex items-center gap-1 ml-2">
                {collection.isPrivate ? (
                  <Lock className="w-4 h-4 text-text-muted" />
                ) : (
                  <Unlock className="w-4 h-4 text-text-muted" />
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-text-muted mb-4">
              <span>{collection.imageIds.length} images</span>
              <span>{collection.isPrivate ? 'Private' : 'Public'}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(collection)}
                className="btn-secondary flex-1 flex items-center justify-center gap-1 text-sm"
              >
                <Edit3 className="w-3 h-3" />
                Edit
              </button>

              <button
                onClick={() => handleShare(collection)}
                className="btn-secondary flex-1 flex items-center justify-center gap-1 text-sm"
              >
                <Share2 className="w-3 h-3" />
                Share
              </button>

              <button
                onClick={() => onDeleteCollection(collection.id)}
                className="btn-secondary flex items-center justify-center text-red-400 hover:text-red-300 text-sm px-3"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {collections.length === 0 && (
        <div className="text-center py-12">
          <div className="text-text-muted mb-4">
            <Lock className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">Your vault is empty</h3>
            <p>Create your first collection to start organizing your favorite images.</p>
          </div>
        </div>
      )}
    </div>
  );
}

