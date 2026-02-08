'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search, Loader2, Plus } from 'lucide-react';

interface RestaurantSearchProps {
  onSelect: (item: { name: string; calories: number; protein: number; carbs: number; fat: number }) => void;
}

// Mock restaurant database for demo
const RESTAURANT_DB = [
  { name: 'Chipotle Chicken Bowl', restaurant: 'Chipotle', calories: 665, protein: 42, carbs: 73, fat: 24 },
  { name: 'Chicken Burrito', restaurant: 'Chipotle', calories: 970, protein: 52, carbs: 105, fat: 37 },
  { name: 'Steak Quesadilla', restaurant: 'Chipotle', calories: 830, protein: 48, carbs: 68, fat: 42 },
  { name: 'Big Mac', restaurant: "McDonald's", calories: 550, protein: 25, carbs: 45, fat: 30 },
  { name: '10pc Chicken Nuggets', restaurant: "McDonald's", calories: 420, protein: 23, carbs: 25, fat: 24 },
  { name: 'Large Fries', restaurant: "McDonald's", calories: 480, protein: 6, carbs: 66, fat: 23 },
  { name: 'Grilled Chicken Sandwich', restaurant: 'Chick-fil-A', calories: 390, protein: 29, carbs: 44, fat: 12 },
  { name: '8pc Nuggets', restaurant: 'Chick-fil-A', calories: 250, protein: 27, carbs: 11, fat: 12 },
  { name: 'Waffle Fries (medium)', restaurant: 'Chick-fil-A', calories: 420, protein: 5, carbs: 45, fat: 24 },
  { name: 'Pepperoni Pizza (slice)', restaurant: 'Pizza Hut', calories: 320, protein: 14, carbs: 34, fat: 14 },
  { name: 'Cheese Pizza (slice)', restaurant: 'Pizza Hut', calories: 280, protein: 12, carbs: 33, fat: 12 },
  { name: 'Meat Lovers (slice)', restaurant: 'Pizza Hut', calories: 380, protein: 16, carbs: 33, fat: 20 },
  { name: 'Chicken Teriyaki Bowl', restaurant: 'Panda Express', calories: 580, protein: 41, carbs: 79, fat: 13 },
  { name: 'Orange Chicken', restaurant: 'Panda Express', calories: 490, protein: 21, carbs: 51, fat: 23 },
  { name: 'Beef & Broccoli', restaurant: 'Panda Express', calories: 150, protein: 12, carbs: 11, fat: 7 },
  { name: 'Grilled Chicken Wrap', restaurant: 'Starbucks', calories: 470, protein: 27, carbs: 46, fat: 20 },
  { name: 'Turkey Bacon Sandwich', restaurant: 'Starbucks', calories: 480, protein: 24, carbs: 43, fat: 24 },
  { name: 'Caramel Macchiato (Grande)', restaurant: 'Starbucks', calories: 250, protein: 10, carbs: 35, fat: 7 },
  { name: 'Double-Double Burger', restaurant: 'In-N-Out', calories: 670, protein: 37, carbs: 39, fat: 41 },
  { name: 'Protein Style Burger', restaurant: 'In-N-Out', calories: 330, protein: 18, carbs: 11, fat: 25 },
  { name: 'Fries', restaurant: 'In-N-Out', calories: 395, protein: 7, carbs: 54, fat: 18 },
];

export default function RestaurantSearch({ onSelect }: RestaurantSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<typeof RESTAURANT_DB>([]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    
    // Simulate AI search
    await new Promise(r => setTimeout(r, 500));
    
    const filtered = RESTAURANT_DB.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.restaurant.toLowerCase().includes(query.toLowerCase())
    );
    
    setResults(filtered);
    setIsSearching(false);
  };

  return (
    <>
      <Button variant="outline" className="flex-1" onClick={() => setIsOpen(true)}>
        <Search className="h-4 w-4 mr-2" />
        Search
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Restaurant Nutrition</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input 
                placeholder="Search restaurant or food..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Button onClick={handleSearch} disabled={isSearching}>
                {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              </Button>
            </div>
            
            <div className="max-h-80 overflow-y-auto space-y-2">
              {results.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-3 bg-muted rounded-lg flex justify-between items-center"
                >
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-muted-foreground">{item.restaurant}</div>
                    <div className="text-sm">
                      {item.calories} cal · {item.protein}g protein
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => {
                      onSelect(item);
                      setIsOpen(false);
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              
              
              {results.length === 0 && !isSearching && query && (
                <p className="text-center text-muted-foreground py-4">
                  No results. Try searching "chicken", "burger", or "pizza"
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
