/**
 * Image Manager
 * Handles main image and freeform layout images
 */
import React from 'react';
import { DatasheetData, DatasheetImage, LayoutImage } from '../../types';
import { ImagePlus, Trash2, Image, Layers, Move } from 'lucide-react';

interface ImageManagerProps {
    data: DatasheetData;
    onSetMainImage: (image: DatasheetImage | null) => void;
    onAddLayoutImage: (image: LayoutImage) => void;
    onRemoveLayoutImage: (id: string) => void;
}

export const ImageManager: React.FC<ImageManagerProps> = ({
    data,
    onSetMainImage,
    onAddLayoutImage,
    onRemoveLayoutImage,
}) => {
    const handleMainImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const url = reader.result as string;
                onSetMainImage({ id: Date.now().toString(), url });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLayoutImageUpload = (e: React.ChangeEvent<HTMLInputElement>, page: 1 | 2) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const url = reader.result as string;
                // Get dimensions for aspect ratio
                const img = new window.Image();
                img.onload = () => {
                    const aspectRatio = img.width / img.height;
                    onAddLayoutImage({
                        id: Date.now().toString(),
                        url,
                        page,
                        x: 10,
                        y: 10,
                        width: 30,
                        aspectRatio,
                    });
                };
                img.src = url;
            };
            reader.readAsDataURL(file);
        }
    };

    const page1Images = data.layoutImages.filter(img => img.page === 1);
    const page2Images = data.layoutImages.filter(img => img.page === 2);

    return (
        <section className="space-y-5">
            {/* Main Image */}
            <div className="space-y-3">
                <div className="flex items-center gap-2">
                    <Image size={16} className="text-blue-500" />
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                        Main Product Image
                    </h3>
                </div>

                <div className="flex items-start gap-4">
                    {/* Preview */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center flex-shrink-0">
                        {data.mainImage ? (
                            <img
                                src={data.mainImage.url}
                                alt="Main product"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <Image size={24} className="text-gray-300" />
                        )}
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col gap-2 flex-1">
                        <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium 
                           bg-white border border-gray-200 rounded-lg cursor-pointer 
                           hover:bg-gray-50 hover:border-gray-300 transition-colors">
                            <ImagePlus size={14} className="text-blue-500" />
                            {data.mainImage ? 'Change Image' : 'Upload Image'}
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={handleMainImageUpload}
                            />
                        </label>

                        {data.mainImage && (
                            <button
                                onClick={() => onSetMainImage(null)}
                                className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-600 hover:underline"
                            >
                                <Trash2 size={12} />
                                Remove
                            </button>
                        )}

                        <p className="text-[10px] text-gray-400">
                            This image appears in the fixed area on Page 1.
                            Recommended: square or portrait orientation.
                        </p>
                    </div>
                </div>
            </div>

            {/* Freeform Images */}
            <div className="space-y-3">
                <div className="flex items-center gap-2">
                    <Layers size={16} className="text-blue-500" />
                    <h3 className="text-sm uppercase tracking-wider text-gray-500 font-bold">
                        Freeform Layout Images
                    </h3>
                </div>

                <p className="text-xs text-gray-500">
                    Add images that you can drag and resize freely on the preview.
                    Use <Move size={10} className="inline" /> to position them.
                </p>

                {/* Add buttons */}
                <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center justify-center gap-2 p-3 
                         bg-gradient-to-br from-blue-50 to-indigo-50 
                         border border-blue-200 rounded-lg cursor-pointer 
                         hover:from-blue-100 hover:to-indigo-100 transition-colors">
                        <ImagePlus size={16} className="text-blue-600" />
                        <span className="text-xs font-medium text-blue-700">Add to Page 1</span>
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => handleLayoutImageUpload(e, 1)}
                        />
                    </label>

                    <label className="flex items-center justify-center gap-2 p-3 
                         bg-gradient-to-br from-purple-50 to-pink-50 
                         border border-purple-200 rounded-lg cursor-pointer 
                         hover:from-purple-100 hover:to-pink-100 transition-colors">
                        <ImagePlus size={16} className="text-purple-600" />
                        <span className="text-xs font-medium text-purple-700">Add to Page 2</span>
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => handleLayoutImageUpload(e, 2)}
                        />
                    </label>
                </div>

                {/* Image lists */}
                {data.layoutImages.length > 0 && (
                    <div className="space-y-2">
                        {/* Page 1 images */}
                        {page1Images.length > 0 && (
                            <div className="text-[10px] uppercase tracking-wide text-gray-400 mt-2">
                                Page 1 ({page1Images.length})
                            </div>
                        )}
                        {page1Images.map((img) => (
                            <ImageListItem
                                key={img.id}
                                image={img}
                                onRemove={() => onRemoveLayoutImage(img.id)}
                            />
                        ))}

                        {/* Page 2 images */}
                        {page2Images.length > 0 && (
                            <div className="text-[10px] uppercase tracking-wide text-gray-400 mt-2">
                                Page 2 ({page2Images.length})
                            </div>
                        )}
                        {page2Images.map((img) => (
                            <ImageListItem
                                key={img.id}
                                image={img}
                                onRemove={() => onRemoveLayoutImage(img.id)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

// Helper component for image list items
const ImageListItem: React.FC<{
    image: LayoutImage;
    onRemove: () => void;
}> = ({ image, onRemove }) => (
    <div className="flex items-center gap-3 p-2 bg-white border border-gray-200 rounded-lg">
        <div className="w-10 h-10 rounded overflow-hidden bg-gray-100 flex-shrink-0">
            <img src={image.url} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-gray-700 truncate">
                Page {image.page} Image
            </div>
            <div className="text-[10px] text-gray-400">
                {Math.round(image.width)}% width • Position: ({Math.round(image.x)}%, {Math.round(image.y)}%)
            </div>
        </div>
        <button
            onClick={onRemove}
            className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
        >
            <Trash2 size={14} />
        </button>
    </div>
);
