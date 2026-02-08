'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Plus, Camera, Search, Utensils, Loader2 } from 'lucide-react';
import PhotoAnalyzer from './PhotoAnalyzer';
import RestaurantSearch from './RestaurantSearch';

interface FoodLog {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  photoUrl?: string;
  createdAt: string;
}

interface DashboardProps {
  user: {
    name: string;
    calorieTarget: number;
    proteinTarget: number;
    carbsTarget: number;
    fatTarget: number;
  };
  logs: FoodLog[];
  onAddFood: (food: Omit<FoodLog, 'id' | 'createdAt'>) => void;
}

export default function Dashboard({ user, logs, onAddFood }: DashboardProps) {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newFood, setNewFood] = useState({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 });

  // Calculate totals
  const totals = logs.reduce((acc, log) => ({
    calories: acc.calories + log.calories,
    protein: acc.protein + log.protein,
    carbs: acc.carbs + log.carbs,
    fat: acc.fat + log.fat,
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const macros = [
    { name: 'Calories', current: totals.calories, target: user.calorieTarget, color: 'bg-orange-500', unit: '' },
    { name: 'Protein', current: totals.protein, target: user.proteinTarget, color: 'bg-blue-500', unit: 'g' },
    { name: 'Carbs', current: totals.carbs, target: user.carbsTarget, color: 'bg-green-500', unit: 'g' },
    { name: 'Fat', current: totals.fat, target: user.fatTarget, color: 'bg-yellow-500', unit: 'g' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Hello, {user.name}! 👋</h1>
            <p className="text-muted-foreground">Today's progress</p>
          </div>
          <Button size="icon" onClick={() => setShowAddDialog(true)}>
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        {/* Macro Cards */}
        <div className="grid grid-cols-2 gap-3">
          {macros.map((macro) => (
            <Card key={macro.name}>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground mb-1">{macro.name}</div>
                <div className="text-2xl font-bold">
                  {Math.round(macro.current)}{macro.unit}
                  <span className="text-sm font-normal text-muted-foreground">
                    /{macro.target}{macro.unit}
                  </span>
                </div>
                <Progress 
                  value={(macro.current / macro.target) * 100} 
                  className="mt-2"
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Add</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddDialog(true)}>
              <Utensils className="h-4 w-4 mr-2" />
              Text
            </Button>
            <PhotoAnalyzer onAnalyze={(food) => onAddFood(food)} />
            <RestaurantSearch onSelect={(item) => onAddFood(item)} />
          </CardContent>
        </Card>

        {/* Recent Logs */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Today's Meals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {logs.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No meals logged yet today</p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    {log.photoUrl ? (
                      <img src={log.photoUrl} alt="" className="w-12 h-12 rounded object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded bg-primary/20 flex items-center justify-center">
                        🍽️
                      </div>
                    )}
                    <div>
                      <div className="font-medium">{log.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {log.calories} cal · {log.protein}g protein
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Food Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Food</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input 
              placeholder="Food name (e.g., Grilled chicken salad)"
              value={newFood.name}
              onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm">Calories</label>
                <Input 
                  type="number"
                  value={newFood.calories}
                  onChange={(e) => setNewFood({ ...newFood, calories: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm">Protein (g)</label>
                <Input 
                  type="number"
                  value={newFood.protein}
                  onChange={(e) => setNewFood({ ...newFood, protein: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm">Carbs (g)</label>
                <Input 
                  type="number"
                  value={newFood.carbs}
                  onChange={(e) => setNewFood({ ...newFood, carbs: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm">Fat (g)</label>
                <Input 
                  type="number"
                  value={newFood.fat}
                  onChange={(e) => setNewFood({ ...newFood, fat: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
            
            <Button 
              className="w-full"
              onClick={() => {
                onAddFood(newFood);
                setShowAddDialog(false);
                setNewFood({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 });
              }}
              disabled={!newFood.name}
            >
              Add Food
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
