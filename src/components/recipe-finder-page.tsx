"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { ChefHatIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Search, Sparkles, Loader2, ListFilter, Salad } from 'lucide-react';
import { RecipeCard } from './recipe-card';
import type { Recipe, Filters } from '@/types';
import { getAISuggestions, findRecipesByIngredients } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Skeleton } from './ui/skeleton';

const initialFilters: Filters = {
  query: '',
  diet: 'all',
  cuisine: 'all',
  excludeIngredients: [],
  maxCalories: 5000,
};

const allCuisines = ["Italian", "Mexican", "American", "Chinese", "Indian", "Japanese", "Thai", "French", "Greek", "Spanish", "Mediterranean"];
const allDiets = ["Vegetarian", "Vegan", "Gluten-Free", "Keto", "Paleo", "Pescatarian"];

export default function RecipeFinderPage() {
  const [ingredients, setIngredients] = useState<string[]>(['pasta', 'tomatoes', 'basil']);
  const [ingredientInput, setIngredientInput] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [excludeIngredientInput, setExcludeIngredientInput] = useState('');
  
  const [isLoading, setIsLoading] = useState(true);
  const [isAISuggesting, setIsAISuggesting] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const { toast } = useToast();
  const availableCuisines = useMemo(() => allCuisines, []);
  const availableDiets = useMemo(() => allDiets, []);


  const handleAddIngredient = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && ingredientInput.trim()) {
      e.preventDefault();
      const newIngredient = ingredientInput.trim().toLowerCase();
      if (!ingredients.includes(newIngredient)) {
        setIngredients([...ingredients, newIngredient]);
      }
      setIngredientInput('');
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(i => i !== ingredientToRemove));
  };
  
  const handleAddExcludeIngredient = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && excludeIngredientInput.trim()) {
      e.preventDefault();
      const newExclude = excludeIngredientInput.trim().toLowerCase();
      if (!filters.excludeIngredients.includes(newExclude)) {
        setFilters(prev => ({...prev, excludeIngredients: [...prev.excludeIngredients, newExclude]}));
      }
      setExcludeIngredientInput('');
    }
  };

  const handleRemoveExcludeIngredient = (ingredientToRemove: string) => {
    setFilters(prev => ({...prev, excludeIngredients: prev.excludeIngredients.filter(i => i !== ingredientToRemove)}));
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) {
      toast({
        title: 'No ingredients',
        description: 'Please add some ingredients to find recipes.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setRecipes([]);
    setFilteredRecipes([]);
    setAiSuggestions([]);
    try {
      const result = await findRecipesByIngredients({ ingredients: ingredients.join(', ') });
      if ('error' in result) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
        setRecipes([]);
      } else {
        setRecipes(result.recipes);
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not fetch recipes. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGetSuggestions = async () => {
    if (ingredients.length === 0) {
      toast({ title: 'Add Ingredients First', description: 'Please enter some ingredients to get suggestions.', variant: 'destructive' });
      return;
    }
    setIsAISuggesting(true);
    setAiSuggestions([]);
    const result = await getAISuggestions({ ingredients: ingredients.join(', ') });
    if ('error' in result) {
        toast({ title: 'AI Suggestion Error', description: result.error, variant: 'destructive' });
    } else {
        setAiSuggestions(result.filter(s => !ingredients.includes(s)));
    }
    setIsAISuggesting(false);
  };
  
  const addSuggestionToIngredients = (suggestion: string) => {
    if (!ingredients.includes(suggestion)) {
      setIngredients([...ingredients, suggestion]);
      setAiSuggestions(aiSuggestions.filter(s => s !== suggestion));
    }
  }

  useEffect(() => {
    const applyFilters = () => {
      let tempRecipes = [...recipes];
      
      if (filters.query) {
        tempRecipes = tempRecipes.filter(r => r.title.toLowerCase().includes(filters.query.toLowerCase()));
      }
      if (filters.diet !== 'all') {
        tempRecipes = tempRecipes.filter(r => r.diets.map(d => d.toLowerCase()).includes(filters.diet.toLowerCase()));
      }
      if (filters.cuisine !== 'all') {
        tempRecipes = tempRecipes.filter(r => r.cuisine.map(c => c.toLowerCase()).includes(filters.cuisine.toLowerCase()));
      }
      if (filters.maxCalories < 5000) {
        tempRecipes = tempRecipes.filter(r => r.calories <= filters.maxCalories);
      }
      if (filters.excludeIngredients.length > 0) {
          tempRecipes = tempRecipes.filter(r => 
              !r.ingredients.some(i => filters.excludeIngredients.includes(i.toLowerCase()))
          );
      }
      setFilteredRecipes(tempRecipes);
    };
    applyFilters();
  }, [recipes, filters]);

  useEffect(() => {
    handleSearch();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderSidebar = () => (
    <aside className="space-y-8">
        <Card className="bg-secondary/30 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-headline"><Salad className="text-primary"/> Your Pantry</CardTitle>
                <CardDescription>Add the ingredients you have on hand.</CardDescription>
            </CardHeader>
            <CardContent>
                <Input
                    type="text"
                    placeholder="e.g., chicken, rice"
                    value={ingredientInput}
                    onChange={(e) => setIngredientInput(e.target.value)}
                    onKeyDown={handleAddIngredient}
                    className="text-base"
                />
                <div className="flex flex-wrap gap-2 mt-4">
                    {ingredients.map(ing => (
                    <Badge key={ing} variant="secondary" className="py-1.5 px-3 text-sm capitalize">
                        {ing}
                        <button onClick={() => handleRemoveIngredient(ing)} className="ml-2 rounded-full hover:bg-destructive/20 transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                    </Badge>
                    ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 mt-6">
                    <Button onClick={handleSearch} size="lg" className="w-full font-bold">
                        <Search /> Find Recipes
                    </Button>
                    <Button onClick={handleGetSuggestions} size="lg" variant="outline" className="w-full font-bold" disabled={isAISuggesting}>
                        {isAISuggesting ? <Loader2 className="animate-spin" /> : <Sparkles />}
                        AI Suggestions
                    </Button>
                </div>
            </CardContent>
        </Card>

        {aiSuggestions.length > 0 && (
          <Card className="animate-in fade-in-50 bg-secondary/30 border-primary/20">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">AI Suggestions</CardTitle>
              <CardDescription>Click to add these to your pantry.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {aiSuggestions.map((s, i) => (
                <Badge key={`${s}-${i}`} onClick={() => addSuggestionToIngredients(s)} variant="outline" className="cursor-pointer hover:bg-primary/80 hover:text-primary-foreground capitalize text-base py-1 px-3 border-primary text-primary transition-colors">{s}</Badge>
              ))}
            </CardContent>
          </Card>
        )}
        
        <Card className="bg-secondary/30 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-headline"><ListFilter className="text-primary" /> Filters</CardTitle>
                <CardDescription>Refine your recipe search.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="search-query">Search by name</Label>
                    <Input id="search-query" placeholder="e.g., Spicy Chili" value={filters.query} onChange={e => setFilters(f => ({...f, query: e.target.value}))} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="diet-filter">Diet</Label>
                        <Select value={filters.diet} onValueChange={v => setFilters(f => ({...f, diet: v}))}>
                            <SelectTrigger id="diet-filter"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                {availableDiets.map(d => <SelectItem key={d} value={d} className="capitalize">{d}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cuisine-filter">Cuisine</Label>
                        <Select value={filters.cuisine} onValueChange={v => setFilters(f => ({...f, cuisine: v}))}>
                            <SelectTrigger id="cuisine-filter"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                {availableCuisines.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="space-y-3">
                    <Label>Max Calories: <span className="font-bold text-primary">{filters.maxCalories} kcal</span></Label>
                    <Slider defaultValue={[5000]} max={5000} step={50} onValueChange={([val]) => setFilters(f => ({...f, maxCalories: val}))} />
                </div>
                <div className="space-y-2">
                    <Label>Exclude Ingredients</Label>
                    <Input placeholder="e.g., nuts, dairy" value={excludeIngredientInput} onChange={e => setExcludeIngredientInput(e.target.value)} onKeyDown={handleAddExcludeIngredient} />
                    <div className="flex flex-wrap gap-2 pt-2">
                        {filters.excludeIngredients.map(ing => (
                        <Badge key={ing} variant="destructive" className="py-1 px-2 text-sm capitalize">
                            {ing}
                            <button onClick={() => handleRemoveExcludeIngredient(ing)} className="ml-2 rounded-full hover:bg-background/20">
                            <X className="w-4 h-4" />
                            </button>
                        </Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    </aside>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background to-[#0A0A0A]">
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-primary/20">
        <div className="container mx-auto flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
                <ChefHatIcon className="w-10 h-10 text-primary" />
                <h1 className="text-4xl font-bold font-headline text-white tracking-tight">SmartRecipe</h1>
            </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid lg:grid-cols-[350px_1fr] xl:grid-cols-[420px_1fr] gap-12">
            {renderSidebar()}
            <section>
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-4xl font-headline font-bold">Delicious Results</h2>
                    <span className="text-muted-foreground font-bold">{filteredRecipes.length} recipes found</span>
                </div>
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {Array.from({ length: 6 }).map((_, i) => (
                           <Card key={i} className="bg-secondary/30">
                               <CardHeader className="p-0">
                                   <Skeleton className="h-56 w-full" />
                               </CardHeader>
                               <CardContent className="p-4 space-y-3">
                                   <Skeleton className="h-6 w-3/4" />
                                   <Skeleton className="h-4 w-1/2" />
                                   <Skeleton className="h-4 w-1/4" />
                               </CardContent>
                           </Card>
                        ))}
                    </div>
                ) : filteredRecipes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 animate-in fade-in-50">
                        {filteredRecipes.map((recipe, i) => (
                        <RecipeCard key={`${recipe.title}-${i}`} recipe={recipe} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 border-2 border-dashed border-primary/20 rounded-xl bg-secondary/20">
                        <h3 className="text-2xl font-semibold font-headline">No Recipes Found</h3>
                        <p className="text-muted-foreground mt-2">Try changing your ingredients or filters.</p>
                        <Button onClick={handleSearch} className="mt-6">
                           <Search className="mr-2" /> Try Searching Again
                        </Button>
                    </div>
                )}
            </section>
        </div>
      </main>
      <footer className="w-full mt-24 py-8 border-t border-primary/20">
          <div className="container mx-auto text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} SmartRecipe. All Rights Reserved. Created with ❤️ in Firebase Studio.</p>
          </div>
      </footer>
    </div>
  );
}
