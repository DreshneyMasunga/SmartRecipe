"use client";

import Image from 'next/image';
import type { Recipe } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Zap, Heart, Flame, Wheat, Leaf, Star } from 'lucide-react';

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

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 group bg-card/50 hover:bg-card/90 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
      <CardHeader className="p-0">
        <div className="relative w-full h-56 overflow-hidden">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            data-ai-hint="recipe food"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
           <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
             <Star className="w-5 h-5 text-primary" fill="currentColor" />
             <span className="text-white font-bold text-lg">{recipe.likes}</span>
           </div>
        </div>
        <div className="p-4">
          <CardTitle className="text-xl leading-tight font-headline">{recipe.title}</CardTitle>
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
            <div className="flex items-center col-span-2">
                <Utensils className="w-4 h-4 mr-2 text-primary/80" />
                <span>{recipe.usedIngredientCount} included, {recipe.missedIngredientCount} missing</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
        {recipe.cuisine.map((c, i) => (
          <Badge key={`${c}-${i}`} variant="outline" className="capitalize border-primary/50 text-primary/80">{c}</Badge>
        ))}
        {recipe.diets.map((d, i) => (
          <Badge key={`${d}-${i}`} variant="secondary" className="capitalize flex items-center">{getDietIcon(d)}{d}</Badge>
        ))}
      </CardFooter>
    </Card>
  );
}
