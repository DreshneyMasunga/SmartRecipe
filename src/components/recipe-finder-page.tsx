"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { ChefHatIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Search, Sparkles, Loader2, ListFilter } from 'lucide-react';
import { RecipeCard } from './recipe-card';
import type { Recipe, Filters } from '@/types';
import { getAISuggestions } from '@/lib/actions';
import { fetchRecipes, getAvailableCuisines, getAvailableDiets } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';

const initialFilters: Filters = {
  query: '',
  diet: 'all',
  cuisine: 'all',
  excludeIngredients: [],
  maxCalories: 2000,
};

export default function RecipeFinderPage() {
  const [ingredients, setIngredients] = useState<string[]>(['pasta', 'tomatoes']);
  const [ingredientInput, setIngredientInput] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [excludeIngredientInput, setExcludeIngredientInput] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isAISuggesting, setIsAISuggesting] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const { toast } = useToast();
  const availableCuisines = useMemo(() => getAvailableCuisines(), []);
  const availableDiets = useMemo(() => getAvailableDiets(), []);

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
    try {
      const fetchedRecipes = await fetchRecipes(ingredients);
      setRecipes(fetchedRecipes);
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
    if (Array.isArray(result)) {
        setAiSuggestions(result.filter(s => !ingredients.includes(s)));
    } else {
        toast({ title: 'AI Suggestion Error', description: result.error, variant: 'destructive' });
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
        tempRecipes = tempRecipes.filter(r => r.diets.includes(filters.diet));
      }
      if (filters.cuisine !== 'all') {
        tempRecipes = tempRecipes.filter(r => r.cuisine.includes(filters.cuisine));
      }
      if (filters.maxCalories < 2000) {
        tempRecipes = tempRecipes.filter(r => r.calories <= filters.maxCalories);
      }
      if (filters.excludeIngredients.length > 0) {
          tempRecipes = tempRecipes.filter(r => 
              !r.missedIngredients.some(i => filters.excludeIngredients.includes(i.name.toLowerCase())) &&
              !r.usedIngredients.some(i => filters.excludeIngredients.includes(i.name.toLowerCase()))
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
    <aside className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Sparkles className="text-accent"/> Your Ingredients</CardTitle>
                <CardDescription>Add ingredients you have on hand.</CardDescription>
            </CardHeader>
            <CardContent>
                <Input
                    type="text"
                    placeholder="e.g., chicken, rice"
                    value={ingredientInput}
                    onChange={(e) => setIngredientInput(e.target.value)}
                    onKeyDown={handleAddIngredient}
                />
                <div className="flex flex-wrap gap-2 mt-4">
                    {ingredients.map(ing => (
                    <Badge key={ing} className="py-1 px-2 text-sm">
                        {ing}
                        <button onClick={() => handleRemoveIngredient(ing)} className="ml-2 rounded-full hover:bg-destructive/20">
                        <X className="w-4 h-4" />
                        </button>
                    </Badge>
                    ))}
                </div>
                <div className="flex gap-2 mt-4">
                    <Button onClick={handleSearch} className="w-full">
                        <Search className="mr-2 h-4 w-4" /> Search Recipes
                    </Button>
                    <Button onClick={handleGetSuggestions} variant="outline" className="w-full" disabled={isAISuggesting}>
                        {isAISuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Suggest
                    </Button>
                </div>
            </CardContent>
        </Card>

        {aiSuggestions.length > 0 && (
          <Card className="animate-in fade-in-50">
            <CardHeader>
              <CardTitle>AI Suggestions</CardTitle>
              <CardDescription>Click to add to your ingredients.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {aiSuggestions.map((s, i) => (
                <Badge key={`${s}-${i}`} onClick={() => addSuggestionToIngredients(s)} variant="secondary" className="cursor-pointer hover:bg-accent/80 hover:text-accent-foreground capitalize">{s}</Badge>
              ))}
            </CardContent>
          </Card>
        )}
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><ListFilter className="text-accent" /> Filters</CardTitle>
                <CardDescription>Refine your recipe search.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="search-query">Search by name</Label>
                    <Input id="search-query" placeholder="e.g., Spicy Chili" value={filters.query} onChange={e => setFilters(f => ({...f, query: e.target.value}))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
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
                <div className="space-y-2">
                    <Label>Max Calories: {filters.maxCalories} kcal</Label>
                    <Slider defaultValue={[2000]} max={2000} step={50} onValueChange={([val]) => setFilters(f => ({...f, maxCalories: val}))} />
                </div>
                <div className="space-y-2">
                    <Label>Exclude Ingredients</Label>
                    <Input placeholder="e.g., nuts, dairy" value={excludeIngredientInput} onChange={e => setExcludeIngredientInput(e.target.value)} onKeyDown={handleAddExcludeIngredient} />
                    <div className="flex flex-wrap gap-2 pt-2">
                        {filters.excludeIngredients.map(ing => (
                        <Badge key={ing} variant="destructive" className="py-1 px-2 text-sm">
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
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
                <ChefHatIcon className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline text-primary-foreground tracking-tight">SmartRecipe</h1>
            </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid lg:grid-cols-[320px_1fr] xl:grid-cols-[400px_1fr] gap-8">
            {renderSidebar()}
            <section>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-headline font-bold">Recipes</h2>
                    <span className="text-muted-foreground">{filteredRecipes.length} results</span>
                </div>
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {Array.from({ length: 6 }).map((_, i) => (
                           <Card key={i}>
                               <CardHeader>
                                   <Skeleton className="h-48 w-full" />
                                   <Skeleton className="h-6 w-3/4 mt-4" />
                                   <Skeleton className="h-4 w-1/4 mt-2" />
                               </CardHeader>
                               <CardContent>
                                   <Skeleton className="h-10 w-full" />
                               </CardContent>
                           </Card>
                        ))}
                    </div>
                ) : filteredRecipes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in-50">
                        {filteredRecipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 border-2 border-dashed rounded-lg">
                        <h3 className="text-xl font-semibold">No recipes found</h3>
                        <p className="text-muted-foreground mt-2">Try changing your ingredients or filters.</p>
                    </div>
                )}
            </section>
        </div>
      </main>
      <footer className="w-full mt-12 py-6 border-t">
          <div className="container mx-auto text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} SmartRecipe. All Rights Reserved.</p>
          </div>
      </footer>
    </div>
  );
}
