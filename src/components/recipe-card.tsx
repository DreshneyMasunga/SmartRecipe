"use client";

import Image from 'next/image';
import type { Recipe } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Zap, Heart, Flame, Wheat, Leaf } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const getDietIcon = (diet: string) => {
    if (diet.toLowerCase().includes('vegan')) return <Leaf className="w-4 h-4 mr-1" />;
    if (diet.toLowerCase().includes('vegetarian')) return <Leaf className="w-4 h-4 mr-1" />;
    if (diet.toLowerCase().includes('gluten free')) return <Wheat className="w-4 h-4 mr-1" />;
    return null;
  }

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative w-full h-48">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover"
            data-ai-hint="recipe food"
          />
        </div>
        <div className="p-4">
          <CardTitle className="text-xl leading-tight font-headline">{recipe.title}</CardTitle>
          <CardDescription className="flex items-center pt-2 text-sm text-muted-foreground">
            <Heart className="w-4 h-4 mr-1 text-red-500" /> {recipe.likes} likes
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center">
                <Flame className="w-4 h-4 mr-2 text-accent" />
                <span>{recipe.calories} kcal</span>
            </div>
            <div className="flex items-center">
                <Zap className="w-4 h-4 mr-2 text-accent" />
                <span>{recipe.protein} protein</span>
            </div>
            <div className="flex items-center">
                <Utensils className="w-4 h-4 mr-2 text-accent" />
                <span>{recipe.usedIngredientCount + recipe.missedIngredientCount} ingredients</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
        {recipe.cuisine.map((c, i) => (
          <Badge key={`${c}-${i}`} variant="outline" className="capitalize">{c}</Badge>
        ))}
        {recipe.diets.map((d, i) => (
          <Badge key={`${d}-${i}`} variant="secondary" className="capitalize flex items-center">{getDietIcon(d)}{d}</Badge>
        ))}
      </CardFooter>
    </Card>
  );
}
