'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { motion, AnimatePresence } from 'framer-motion';

const GOALS = [
  { id: 'lose_weight', label: 'Lose Weight', emoji: '🔥', description: 'Calorie deficit for fat loss' },
  { id: 'maintain', label: 'Maintain', emoji: '⚖️', description: 'Keep current weight' },
  { id: 'gain_muscle', label: 'Gain Muscle', emoji: '💪', description: 'Calorie surplus + protein' },
];

const RESTRICTIONS = [
  'Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 
  'Keto', 'Low-carb', 'Halal', 'Kosher'
];

interface OnboardingData {
  name: string;
  goal: string;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
  fiberTarget: number;
  restrictions: string[];
}

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingData>({
    name: '',
    goal: '',
    calorieTarget: 2000,
    proteinTarget: 150,
    carbsTarget: 200,
    fatTarget: 65,
    fiberTarget: 30,
    restrictions: [],
  });

  const updateData = (updates: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const steps = [
    // Step 0: Welcome
    <motion.div key="welcome" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
      <div className="text-6xl mb-6">🥗</div>
      <h1 className="text-4xl font-bold mb-4">Welcome to Bowly</h1>
      <p className="text-xl text-muted-foreground mb-8">Your AI nutrition companion</p>
      <Button size="lg" onClick={() => setStep(1)} className="w-full">Get Started</Button>
    </motion.div>,

    // Step 1: Name
    <motion.div key="name" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="text-2xl font-bold mb-6">What should we call you?</h2>
      <Input 
        placeholder="Your name" 
        value={data.name}
        onChange={(e) => updateData({ name: e.target.value })}
        className="mb-6"
      />
      <Button 
        onClick={() => data.name && setStep(2)} 
        disabled={!data.name}
        className="w-full"
      >
        Continue
      </Button>
    </motion.div>,

    // Step 2: Goal
    <motion.div key="goal" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="text-2xl font-bold mb-6">What's your goal?</h2>
      <div className="space-y-3">
        {GOALS.map((goal) => (
          <Card 
            key={goal.id}
            className={`cursor-pointer transition-all ${data.goal === goal.id ? 'ring-2 ring-primary' : ''}`}
            onClick={() => {
              updateData({ goal: goal.id });
              // Auto-adjust calories based on goal
              const baseCalories = 2000;
              const newCalories = goal.id === 'lose_weight' ? baseCalories - 500 : 
                                 goal.id === 'gain_muscle' ? baseCalories + 300 : baseCalories;
              updateData({ calorieTarget: newCalories });
              setTimeout(() => setStep(3), 300);
            }}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <span className="text-3xl">{goal.emoji}</span>
              <div>
                <div className="font-semibold">{goal.label}</div>
                <div className="text-sm text-muted-foreground">{goal.description}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>,

    // Step 3: Macros
    <motion.div key="macros" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="text-2xl font-bold mb-2">Daily Targets</h2>
      <p className="text-muted-foreground mb-6">Adjust to match your needs</p>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <span>Calories</span>
            <span className="font-bold">{data.calorieTarget}</span>
          </div>
          <Slider 
            value={[data.calorieTarget]} 
            min={1200} 
            max={4000} 
            step={50}
            onValueChange={([v]) => updateData({ calorieTarget: v })}
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <span>Protein (g)</span>
            <span className="font-bold">{data.proteinTarget}g</span>
          </div>
          <Slider 
            value={[data.proteinTarget]} 
            min={50} 
            max={300} 
            step={5}
            onValueChange={([v]) => updateData({ proteinTarget: v })}
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <span>Carbs (g)</span>
            <span className="font-bold">{data.carbsTarget}g</span>
          </div>
          <Slider 
            value={[data.carbsTarget]} 
            min={50} 
            max={500} 
            step={10}
            onValueChange={([v]) => updateData({ carbsTarget: v })}
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <span>Fat (g)</span>
            <span className="font-bold">{data.fatTarget}g</span>
          </div>
          <Slider 
            value={[data.fatTarget]} 
            min={30} 
            max={150} 
            step={5}
            onValueChange={([v]) => updateData({ fatTarget: v })}
          />
        </div>
      </div>
      
      <Button onClick={() => setStep(4)} className="w-full mt-6">Continue</Button>
    </motion.div>,

    // Step 4: Restrictions
    <motion.div key="restrictions" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <h2 className="text-2xl font-bold mb-2">Dietary Restrictions</h2>
      <p className="text-muted-foreground mb-6">Select all that apply</p>
      
      <div className="grid grid-cols-2 gap-3">
        {RESTRICTIONS.map((r) => (
          <Button
            key={r}
            variant={data.restrictions.includes(r) ? 'default' : 'outline'}
            onClick={() => {
              const newRestrictions = data.restrictions.includes(r)
                ? data.restrictions.filter(x => x !== r)
                : [...data.restrictions, r];
              updateData({ restrictions: newRestrictions });
            }}
          >
            {r}
          </Button>
        ))}
      </div>
      
      <Button onClick={() => onComplete(data)} className="w-full mt-6">Start Tracking</Button>
    </motion.div>,
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-50 to-blue-50">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <AnimatePresence mode="wait">
            {steps[step]}
          </AnimatePresence>
          
          {step > 0 && (
            <div className="flex justify-center gap-2 mt-6">
              {steps.map((_, i) => (
                <div 
                  key={i}
                  className={`w-2 h-2 rounded-full ${i === step ? 'bg-primary' : 'bg-muted'}`}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
