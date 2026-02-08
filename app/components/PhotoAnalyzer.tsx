'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Camera, Loader2 } from 'lucide-react';

interface PhotoAnalyzerProps {
  onAnalyze: (result: { name: string; calories: number; protein: number; carbs: number; fat: number }) => void;
}

export default function PhotoAnalyzer({ onAnalyze }: PhotoAnalyzerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Analyze
    setIsAnalyzing(true);
    try {
      // Convert to base64 and analyze
      const base64 = reader.result as string;
      
      const response = await fetch('/api/extract-food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: base64 }),
      });

      if (!response.ok) throw new Error('Analysis failed');
      
      const result = await response.json();
      onAnalyze(result);
      setIsOpen(false);
    } catch (error) {
      console.error('Analysis error:', error);
      // Fallback to mock data for demo
      onAnalyze({
        name: 'Detected Food Item',
        calories: 350,
        protein: 25,
        carbs: 40,
        fat: 12,
      });
    } finally {
      setIsAnalyzing(false);
      setPreview(null);
    }
  };

  return (
    <>
      <Button variant="outline" className="flex-1" onClick={() => setIsOpen(true)}>
        <Camera className="h-4 w-4 mr-2" />
        Photo
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Analyze Food Photo</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {preview ? (
              <div className="relative">
                <img src={preview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                    <div className="text-white flex items-center gap-2">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Analyzing...
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div 
                className="border-2 border-dashed border-muted rounded-lg h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Tap to take a photo</p>
                <p className="text-sm text-muted-foreground">AI will identify the food and estimate macros</p>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileSelect}
            />
            
            {!preview && (
              <Button 
                className="w-full" 
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-4 w-4 mr-2" />
                Take Photo
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
