import { useCallback } from 'react';
import { Upload, ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const ImageUpload = ({ onImageSelect }) => {
  const { toast } = useToast();

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    } else {
      toast({
        title: "Invalid file",
        description: "Please upload an image file",
        variant: "destructive"
      });
    }
  }, [onImageSelect, toast]);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageSelect(file);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="relative w-full max-w-2xl mx-auto"
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        id="image-upload"
      />
      <label
        htmlFor="image-upload"
        className="flex flex-col items-center justify-center w-full h-96 border-2 border-dashed border-border rounded-2xl cursor-pointer gradient-card backdrop-blur-sm hover:border-primary transition-all duration-300 shadow-card hover:shadow-glow"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 animate-float">
          <div className="p-6 rounded-full gradient-primary mb-4 shadow-glow">
            <ImageIcon className="w-12 h-12 text-white" />
          </div>
          <p className="mb-2 text-xl font-semibold text-foreground">
            Drop your image here
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            or click to browse
          </p>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50">
            <Upload className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">
              PNG, JPG, WEBP up to 20MB
            </span>
          </div>
        </div>
      </label>
    </div>
  );
};
