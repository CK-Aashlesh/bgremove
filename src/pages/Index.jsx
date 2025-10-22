import { useState } from 'react';
import { ImageUpload } from '@/components/ImageUpload';
import { ImageProcessor } from '@/components/ImageProcessor';
import { Sparkles } from 'lucide-react';

const Index = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Powered by AI</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent mb-4">
            Background Remover
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Remove image backgrounds instantly with AI - 100% free, no sign-up required
          </p>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto">
          {!selectedImage ? (
            <ImageUpload onImageSelect={setSelectedImage} />
          ) : (
            <ImageProcessor 
              imageFile={selectedImage} 
              onReset={() => setSelectedImage(null)} 
            />
          )}
        </main>

        {/* Features */}
        <section className="mt-20 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: "100% Free",
              description: "No API keys, no subscriptions, no hidden costs"
            },
            {
              title: "Privacy First",
              description: "All processing happens in your browser"
            },
            {
              title: "AI Powered",
              description: "Advanced machine learning for perfect results"
            }
          ].map((feature, i) => (
            <div 
              key={i} 
              className="p-6 rounded-2xl gradient-card border border-border shadow-card hover:shadow-glow transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Index;
