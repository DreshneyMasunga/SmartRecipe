"use client";

import Image from 'next/image';
import type { Recipe } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Zap, Flame, Wheat, Leaf, Star, Clock, ChefHat } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const getDietIcon = (diet: string) => {
    if (diet.toLowerCase().includes('vegan')) return <Leaf className="w-4 h-4 mr-1 text-green-400" />;
    if (diet.toLowerCase().includes('vegetarian')) return <Leaf className="w-4 h-4 mr-1 text-green-400" />;
    if (diet.toLowerCase().includes('gluten free')) return <Wheat className="w-4 h-4 mr-1 text-yellow-600" />;
    return null;
  }
  
  const encodedImageQuery = encodeURIComponent(recipe.image);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 group bg-secondary/30 hover:bg-secondary/80 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 border-primary/10 cursor-pointer">
          <CardHeader className="p-0">
            <div className="relative w-full h-56 overflow-hidden">
              <Image
                src={`https://source.unsplash.com/800x600/?${encodedImageQuery}`}
                alt={recipe.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={recipe.image}
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
               <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-background/70 backdrop-blur-sm px-3 py-1 rounded-full">
                 <Star className="w-5 h-5 text-primary" fill="currentColor" />
                 <span className="text-white font-bold text-lg">{recipe.likes}</span>
               </div>
            </div>
            <div className="p-4">
              <CardTitle className="text-xl leading-tight font-headline">{recipe.title}</CardTitle>
              <CardDescription className="mt-2 text-muted-foreground line-clamp-2">{recipe.description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex-grow p-4 pt-0">
            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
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
            {recipe.cuisine.map((c, i) => (
              <Badge key={`${c}-${i}`} variant="outline" className="capitalize border-primary/50 text-primary">{c}</Badge>
            ))}
            {recipe.diets.map((d, i) => (
              <Badge key={`${d}-${i}`} variant="secondary" className="capitalize flex items-center">{getDietIcon(d)}{d}</Badge>
            ))}
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <ScrollArea className="max-h-[80vh]">
        <div className="pr-6">
            <DialogHeader className="p-0 mb-4">
              <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden mb-6">
                <Image
                  src={`https://source.unsplash.com/1200x800/?${encodedImageQuery}`}
                  alt={recipe.title}
                  fill
                  className="object-cover"
                  data-ai-hint={recipe.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <DialogTitle className="text-4xl font-headline leading-tight absolute bottom-6 left-6 text-white">{recipe.title}</DialogTitle>
            </DialogHeader>

            <DialogDescription className="text-muted-foreground text-lg mb-6 px-1">
                {recipe.description}
            </DialogDescription>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="md:col-span-1 space-y-6">
                <h3 className="text-2xl font-headline flex items-center gap-2"><Utensils className="text-primary"/> Ingredients</h3>
                <ul className="space-y-2 text-muted-foreground list-disc list-inside bg-secondary/30 p-4 rounded-lg">
                  {recipe.ingredients.map((ing, i) => <li key={i} className="capitalize">{ing}</li>)}
                </ul>

                <h3 className="text-2xl font-headline flex items-center gap-2"><ChefHat className="text-primary"/> Cuisine & Diet</h3>
                <div className="flex flex-wrap gap-2">
                    {recipe.cuisine.map((c, i) => (
                      <Badge key={`${c}-${i}`} variant="outline" className="capitalize border-primary/50 text-primary">{c}</Badge>
                    ))}
                    {recipe.diets.map((d, i) => (
                      <Badge key={`${d}-${i}`} variant="secondary" className="capitalize flex items-center">{getDietIcon(d)}{d}</Badge>
                    ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-2xl font-headline mb-4 flex items-center gap-2"><Clock className="text-primary"/> Instructions</h3>
                <ol className="space-y-4">
                  {recipe.instructions.map((step, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mt-1">{i + 1}</div>
                      <p className="text-muted-foreground flex-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
