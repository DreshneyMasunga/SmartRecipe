"use client";

import Image from 'next/image';
import type { Recipe } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Zap, Flame, Wheat, Leaf, Star, Clock, ChefHat } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from './ui/separator';
import { useState, useEffect } from 'react';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';

// In-memory cache for image URLs
const imageCache = new Map<string, string>();

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('/images/placeholder-food.jpg');
  const { toast } = useToast();

  const getDietIcon = (diet: string) => {
    if (diet.toLowerCase().includes('vegan')) return <Leaf className="w-4 h-4 mr-1.5 text-green-400" />;
    if (diet.toLowerCase().includes('vegetarian')) return <Leaf className="w-4 h-4 mr-1.5 text-green-400" />;
    if (diet.toLowerCase().includes('gluten-free')) return <Wheat className="w-4 h-4 mr-1.5 text-yellow-600" />;
    return null;
  };

  const normalizeImageQuery = (query: string | undefined): string => {
    if (!query) return 'food';
    return query
      .split(' ')
      .slice(0, 2)
      .join(' ')
      .toLowerCase()
      .replace(/[^a-z\s]/g, '');
  };

  useEffect(() => {
    const fetchImage = async () => {
      const query = normalizeImageQuery(recipe.image);
      if (imageCache.has(query)) {
        setImageUrl(imageCache.get(query)!);
        setIsLoaded(true);
        return;
      }
      try {
        if (!process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY) {
          throw new Error('Unsplash API key is missing');
        }
        const response = await fetch(
          `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&client_id=${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}`,
          { signal: AbortSignal.timeout(10000) } // 10s timeout
        );
        if (!response.ok) {
          throw new Error(`Unsplash API error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        if (!data?.urls?.regular) {
          throw new Error('Invalid Unsplash API response: missing image URL');
        }
        const url = `${data.urls.regular}&w=800`; // Request smaller image
        setImageUrl(url);
        imageCache.set(query, url);
      } catch (error: any) {
        console.error('Error fetching Unsplash image:', error.message);
        setImageError(true);
        toast({
          title: 'Image Load Error',
          description: `Failed to load image for ${recipe.title}: ${error.message}. Using placeholder.`,
          variant: 'destructive',
        });
      }
    };
    fetchImage();
  }, [recipe.image, toast]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 group bg-secondary/30 hover:bg-secondary/80 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 border-primary/10 cursor-pointer">
          <CardHeader className="p-0">
            <div className="relative w-full h-56 overflow-hidden">
              {!isLoaded && !imageError && <Skeleton className="absolute inset-0 h-full w-full bg-gray-200" />}
              <Image
                src={imageError ? '/images/placeholder-food.jpg' : imageUrl}
                alt={recipe.title}
                fill
                className={`object-cover transition-opacity duration-500 group-hover:scale-110 ${isLoaded && !imageError ? 'opacity-100' : 'opacity-50'}`}
                data-ai-hint={recipe.image}
                onError={() => {
                  if (!imageError) {
                    setImageError(true);
                    toast({
                      title: 'Image Load Error',
                      description: `Failed to load image for ${recipe.title}. Using placeholder.`,
                      variant: 'destructive',
                    });
                  }
                }}
                onLoadingComplete={() => setIsLoaded(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-primary/20">
                <Star className="w-5 h-5 text-primary" fill="currentColor" />
                <span className="text-white font-bold text-lg">{recipe.likes}</span>
              </div>
              <div className="absolute bottom-0 p-4">
                <CardTitle className="text-2xl text-white leading-tight font-headline">{recipe.title}</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow p-4">
            <CardDescription className="text-muted-foreground line-clamp-3">{recipe.description}</CardDescription>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground mt-4">
              <div className="flex items-center">
                <Flame className="w-4 h-4 mr-2 text-primary/80" />
                <span>{recipe.calories} kcal</span>
              </div>
              <div className="flex items-center">
                <Zap className="w-4 h-4 mr-2 text-primary/80" />
                <span>{recipe.protein} protein</span>
              </div>
              <div className="flex items-center">
                <Utensils className="w-4 h-4 mr-2 text-primary/80" />
                <span>{recipe.ingredients.length} ingredients</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-primary/80" />
                <span>{recipe.instructions.length * 5} min</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
            {recipe.cuisine.slice(0, 2).map((c, i) => (
              <Badge key={`${c}-${i}`} variant="outline" className="capitalize border-primary/50 text-primary">{c}</Badge>
            ))}
            {recipe.diets.slice(0, 2).map((d, i) => (
              <Badge key={`${d}-${i}`} variant="secondary" className="capitalize flex items-center">{getDietIcon(d)}{d}</Badge>
            ))}
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <ScrollArea className="max-h-[90vh]">
          <div className="pr-6">
            <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-6">
              {!isLoaded && !imageError && <Skeleton className="absolute inset-0 h-full w-full bg-gray-200" />}
              <Image
                src={imageError ? '/images/placeholder-food.jpg' : imageUrl}
                alt={recipe.title}
                fill
                className={`object-cover transition-opacity duration-500 ${isLoaded && !imageError ? 'opacity-100' : 'opacity-50'}`}
                data-ai-hint={recipe.image}
                onError={() => {
                  if (!imageError) {
                    setImageError(true);
                    toast({
                      title: 'Image Load Error',
                      description: `Failed to load image for ${recipe.title}. Using placeholder.`,
                      variant: 'destructive',
                    });
                  }
                }}
                onLoadingComplete={() => setIsLoaded(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="px-1">
              <DialogHeader className="mb-6">
                <DialogTitle className="text-4xl lg:text-5xl font-headline leading-tight">{recipe.title}</DialogTitle>
                <DialogDescription className="text-muted-foreground text-lg pt-2">{recipe.description}</DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap gap-2 mb-6">
                {recipe.cuisine.map((c, i) => (
                  <Badge key={`${c}-${i}`} variant="outline" className="capitalize border-primary/50 text-primary text-base py-1 px-3">{c}</Badge>
                ))}
                {recipe.diets.map((d, i) => (
                  <Badge key={`${d}-${i}`} variant="secondary" className="capitalize flex items-center text-base py-1 px-3">{getDietIcon(d)}{d}</Badge>
                ))}
              </div>
              <Separator className="my-8 bg-primary/10" />
              <div className="grid md:grid-cols-3 gap-x-12 gap-y-8">
                <div className="md:col-span-1 space-y-8">
                  <div>
                    <h3 className="text-2xl font-headline flex items-center gap-3 mb-4">
                      <Utensils className="text-primary h-7 w-7" /> Ingredients
                    </h3>
                    <ul className="space-y-2.5 text-muted-foreground list-disc list-inside bg-secondary/30 p-6 rounded-lg border border-primary/10">
                      {recipe.ingredients.map((ing, i) => (
                        <li key={i} className="capitalize text-base">{ing}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-headline flex items-center gap-3 mb-4">
                      <ChefHat className="text-primary h-7 w-7" /> Nutrition
                    </h3>
                    <div className="space-y-2 text-muted-foreground bg-secondary/30 p-6 rounded-lg border border-primary/10">
                      <div className="flex justify-between items-center text-base">
                        <span>Calories:</span> <span className="font-bold text-foreground">{recipe.calories} kcal</span>
                      </div>
                      <div className="flex justify-between items-center text-base">
                        <span>Protein:</span> <span className="font-bold text-foreground">{recipe.protein}</span>
                      </div>
                      <div className="flex justify-between items-center text-base">
                        <span>Fat:</span> <span className="font-bold text-foreground">{recipe.fat}</span>
                      </div>
                      <div className="flex justify-between items-center text-base">
                        <span>Carbs:</span> <span className="font-bold text-foreground">{recipe.carbs}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-2xl font-headline mb-6 flex items-center gap-3">
                    <Clock className="text-primary h-7 w-7" /> Instructions
                  </h3>
                  <ol className="space-y-6">
                    {recipe.instructions.map((step, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mt-1 ring-4 ring-primary/20">
                          {i + 1}
                        </div>
                        <p className="text-muted-foreground flex-1 text-base leading-relaxed pt-2">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
