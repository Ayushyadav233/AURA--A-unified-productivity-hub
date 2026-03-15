"use client";

import { useTasks, useAddTask, useToggleTask, useDeleteTask, Task } from "@/hooks/useTasks";
import { useAppStore } from "@/store";
import { useEffect, useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, CheckSquare, CloudRain, Trash2, Zap, Target, Activity, Calendar, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function TaskManager() {
  const { data: tasks, isLoading } = useTasks();
  const addTask = useAddTask();
  const toggleTask = useToggleTask();
  const deleteTask = useDeleteTask();

  const pendingTaskFromNews = useAppStore((state) => state.pendingTaskFromNews);
  const setPendingTaskFromNews = useAppStore((state) => state.setPendingTaskFromNews);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isWeatherDependent, setIsWeatherDependent] = useState(false);
  const [filter, setFilter] = useState<'All' | 'Active' | 'Weather'>('All');

  useEffect(() => {
    if (pendingTaskFromNews) {
      setNewTaskTitle(pendingTaskFromNews);
      setPendingTaskFromNews(null);
    }
  }, [pendingTaskFromNews, setPendingTaskFromNews]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    addTask.mutate({ title: newTaskTitle, weather_dependent: isWeatherDependent }, {
      onSuccess: () => {
        setNewTaskTitle("");
        setIsWeatherDependent(false);
      }
    });
  };

  const stats = useMemo(() => {
    if (!tasks) return { total: 0, completed: 0, pending: 0, efficiency: 0 };
    const total = tasks.length;
    const completed = tasks.filter(t => t.is_completed).length;
    const pending = total - completed;
    const efficiency = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, efficiency };
  }, [tasks]);

  const filteredTasks = tasks?.filter(task => {
    if (filter === 'Active') return !task.is_completed;
    if (filter === 'Weather') return task.weather_dependent;
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* 1. Neural Performance Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-1 group hover:border-[#3eadff]/20 transition-all duration-500">
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Efficiency Index</span>
                <Activity className="h-4 w-4 text-[#3eadff] opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tighter">{stats.efficiency}%</span>
                <span className="text-[10px] text-[#3eadff] font-bold uppercase tracking-widest">+4.2%</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full mt-3 overflow-hidden">
                <div 
                    className="h-full bg-gradient-to-r from-[#3eadff] to-[#3eadff]/40 rounded-full transition-all duration-1000" 
                    style={{ width: `${stats.efficiency}%` }}
                />
            </div>
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-1 group hover:border-emerald-500/20 transition-all duration-500">
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Active Protocols</span>
                <Target className="h-4 w-4 text-emerald-500 opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-3xl font-bold tracking-tighter">{stats.pending}</span>
            <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-1">Pending Validation</span>
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-1 group hover:border-amber-500/20 transition-all duration-500 text-right">
            <div className="flex items-center justify-between flex-row-reverse">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Operational Pulse</span>
                <Zap className="h-4 w-4 text-amber-500 opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-3xl font-bold tracking-tighter">Real-time</span>
            <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-1 text-right">Synchronization Active</span>
        </div>
      </div>

      {/* 2. Unified Action Prompt */}
      <div className="relative group/prompt">
        <form onSubmit={handleAddTask} className="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-2 pr-4 rounded-3xl focus-within:border-[#3eadff]/40 transition-all duration-500 aura-glow">
          <div className="flex-1 flex items-center px-4">
            <Zap className="h-5 w-5 text-[#3eadff] mr-4 opacity-50" />
            <Input
              placeholder="Inject new protocol into Neural Hub..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="bg-transparent border-none text-xl font-bold tracking-tight focus-visible:ring-0 placeholder:text-white/10 px-0 h-12"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <button
                type="button"
                onClick={() => setIsWeatherDependent(!isWeatherDependent)}
                className={cn(
                    "flex items-center gap-2 px-4 py-3 rounded-2xl transition-all border border-white/5",
                    isWeatherDependent 
                        ? "bg-[#3eadff]/20 text-[#3eadff] border-[#3eadff]/40" 
                        : "bg-white/5 text-white/40 hover:bg-white/10"
                )}
            >
                <CloudRain className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest hidden md:inline">Atmospheric Sync</span>
            </button>
            <Button 
                type="submit" 
                disabled={addTask.isPending || !newTaskTitle.trim()}
                className="h-12 w-12 rounded-2xl bg-[#3eadff] hover:bg-[#3eadff]/80 text-black flex items-center justify-center border-none shadow-lg aura-glow"
            >
              <Plus className="h-6 w-6" />
            </Button>
          </div>
        </form>
      </div>

      {/* 3. Task Stream */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-6">
                <button 
                    onClick={() => setFilter('All')} 
                    className={cn("text-[10px] font-bold uppercase tracking-[0.2em] transition-all", filter === 'All' ? "text-white" : "text-white/20 hover:text-white/40")}
                >
                    Full Stream
                </button>
                <button 
                    onClick={() => setFilter('Active')} 
                    className={cn("text-[10px] font-bold uppercase tracking-[0.2em] transition-all", filter === 'Active' ? "text-white" : "text-white/20 hover:text-white/40")}
                >
                    Incomplete
                </button>
                <button 
                    onClick={() => setFilter('Weather')} 
                    className={cn("text-[10px] font-bold uppercase tracking-[0.2em] transition-all", filter === 'Weather' ? "text-white" : "text-white/20 hover:text-white/40")}
                >
                    Atmospheric
                </button>
            </div>
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{filteredTasks?.length || 0} Protocols Identified</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-2xl bg-white/[0.02]" />
            ))
          ) : filteredTasks?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white/[0.01] border border-dashed border-white/5 rounded-[2.5rem]">
               <CheckSquare className="h-12 w-12 text-white/5 mb-4" />
               <span className="text-sm font-bold text-white/20 uppercase tracking-widest">Neural Buffer Empty</span>
            </div>
          ) : (
            filteredTasks?.map((task) => (
              <div 
                key={task.id} 
                className={cn(
                    "flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl group transition-all duration-500 hover:border-[#3eadff]/20",
                    task.is_completed && "opacity-40 grayscale-[50%]"
                )}
              >
                <div className="flex items-center gap-6 flex-1">
                    <div className="relative">
                        <Checkbox 
                            checked={task.is_completed} 
                            onCheckedChange={(checked) => toggleTask.mutate({ id: task.id, is_completed: checked as boolean })}
                            disabled={toggleTask.isPending}
                            className="h-6 w-6 rounded-lg border-white/10 data-[state=checked]:bg-[#3eadff] data-[state=checked]:border-transparent"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className={cn(
                            "text-lg font-bold tracking-tight transition-all duration-500", 
                            task.is_completed && "line-through text-white/40"
                        )}>
                            {task.title}
                        </span>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-[9px] font-bold text-white/20 uppercase tracking-widest">
                                <Calendar className="h-3 w-3" />
                                Today
                            </div>
                            {task.weather_dependent && (
                                <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#3eadff] uppercase tracking-widest">
                                    <CloudRain className="h-3 w-3" />
                                    Environmental Sync
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={() => deleteTask.mutate(task.id)}
                        disabled={deleteTask.isPending}
                        className="p-3 bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-all border border-white/5"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5">
                        <MoreHorizontal className="h-4 w-4 text-white/20" />
                    </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
