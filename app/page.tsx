'use client';

import { useState, useEffect } from 'react';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';

interface User {
  id: string;
  name: string;
  calorieTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}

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

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<FoodLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user
    const savedUser = localStorage.getItem('bowly_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      // Load logs from localStorage
      const savedLogs = localStorage.getItem('bowly_logs');
      if (savedLogs) {
        setLogs(JSON.parse(savedLogs));
      }
    }
    setLoading(false);
  }, []);

  const handleOnboardingComplete = (data: any) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name: data.name,
      calorieTarget: data.calorieTarget,
      proteinTarget: data.proteinTarget,
      carbsTarget: data.carbsTarget,
      fatTarget: data.fatTarget,
    };
    
    localStorage.setItem('bowly_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const handleAddFood = (food: Omit<FoodLog, 'id' | 'createdAt'>) => {
    const newLog: FoodLog = {
      ...food,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    
    const updatedLogs = [...logs, newLog];
    setLogs(updatedLogs);
    localStorage.setItem('bowly_logs', JSON.stringify(updatedLogs));
  };

  const handleReset = () => {
    localStorage.removeItem('bowly_user');
    localStorage.removeItem('bowly_logs');
    setUser(null);
    setLogs([]);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <>
      <Dashboard 
        user={user} 
        logs={logs} 
        onAddFood={handleAddFood}
      />
      <button 
        onClick={handleReset}
        className="fixed bottom-4 right-4 text-xs text-muted-foreground hover:text-foreground"
      >
        Reset Data
      </button>
    </>
  );
}
