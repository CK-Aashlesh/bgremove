import { useState, useEffect } from 'react';
import { Download, Loader2, X, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { removeBackground, loadImage } from '@/utils/backgroundRemoval';
import { useToast } from '@/hooks/use-toast';

export const ImageProcessor = ({ imageFile, onReset }) => {
  const [originalUrl, setOriginalUrl] = useState(null);
  const [processedUrl, setProcessedUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const { toast } = useToast();

  const processImage = async (file) => {
    setIsProcessing(true);
    setProgress('Loading image...');
    
    try {
      const img = await loadImage(file);
      const resultBlob = await removeBackground(img, setProgress);
      const resultUrl = URL.createObjectURL(resultBlob);
      setProcessedUrl(resultUrl);
      
      toast({
        title: "Success!",
        description: "Background removed successfully",
      });
    } catch (error) {
      console.error('Processing error:', error);
      toast({
        title: "Processing failed",
        description: error.message || "Failed to remove background",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
      setProgress('');
    }
  };

  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setOriginalUrl(url);
      processImage(imageFile);
    }
  }, [imageFile]);

  const handleDownload = () => {
    if (processedUrl) {
      const a = document.createElement('a');
      a.href = processedUrl;
      a.download = 'removed-background.png';
      a.click();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Your Image</h2>
        <Button
          onClick={onReset}
          variant="outline"
          className="gap-2"
        >
          <X className="w-4 h-4" />
          Clear
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Original Image */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-muted-foreground">Original</h3>
          <div className="relative rounded-2xl overflow-hidden gradient-card shadow-card border border-border">
            {originalUrl && (
              <img
                src={originalUrl}
                alt="Original"
                className="w-full h-auto"
              />
            )}
          </div>
        </div>

        {/* Processed Image */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-primary">Background Removed</h3>
          <div className="relative rounded-2xl overflow-hidden gradient-card shadow-card border border-border">
            {isProcessing ? (
              <div className="flex flex-col items-center justify-center h-96 gap-4">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground animate-pulse">
                  {progress}
                </p>
              </div>
            ) : processedUrl ? (
              <div 
                className="w-full h-auto relative"
                style={{
                  backgroundImage: 'linear-gradient(45deg, hsl(250 40% 15%) 25%, transparent 25%, transparent 75%, hsl(250 40% 15%) 75%, hsl(250 40% 15%)), linear-gradient(45deg, hsl(250 40% 15%) 25%, transparent 25%, transparent 75%, hsl(250 40% 15%) 75%, hsl(250 40% 15%))',
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 10px 10px'
                }}
              >
                <img
                  src={processedUrl}
                  alt="Processed"
                  className="w-full h-auto"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {processedUrl && !isProcessing && (
        <div className="flex justify-center gap-4">
          <Button
            onClick={handleDownload}
            className="gap-2 gradient-primary shadow-glow hover:shadow-glow hover:scale-105 transition-all"
            size="lg"
          >
            <Download className="w-5 h-5" />
            Download Image
          </Button>
          <Button
            onClick={() => processImage(imageFile)}
            variant="outline"
            className="gap-2"
            size="lg"
          >
            <RotateCcw className="w-5 h-5" />
            Reprocess
          </Button>
        </div>
      )}
    </div>
  );
};
