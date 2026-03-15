import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export interface Task {
  id: string;
  title: string;
  is_completed: boolean;
  weather_dependent: boolean;
  created_at: string;
}

// Mock tasks since Supabase won't work without Real Keys
let mockDb: Task[] = [
  { id: '1', title: 'Buy Groceries', is_completed: false, weather_dependent: false, created_at: new Date().toISOString() },
  { id: '2', title: 'Mow the Lawn', is_completed: false, weather_dependent: true, created_at: new Date().toISOString() },
];

export const fetchTasks = async (): Promise<Task[]> => {
  // If we had a real supabase URL:
  /*
  const { data, error } = await supabase.from('tasks').select('*').order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data;
  */
  await new Promise(res => setTimeout(res, 500));
  return [...mockDb].reverse();
};

export const insertTask = async (task: Partial<Task>): Promise<Task> => {
  /*
  const { data, error } = await supabase.from('tasks').insert(task).select().single();
  if (error) throw new Error(error.message);
  return data;
  */
  await new Promise(res => setTimeout(res, 300));
  const newTask = {
    id: Math.random().toString(),
    title: task.title || 'New Task',
    is_completed: false,
    weather_dependent: task.weather_dependent || false,
    created_at: new Date().toISOString()
  };
  mockDb.push(newTask);
  return newTask;
};

export const toggleTask = async (id: string, is_completed: boolean) => {
  /*
  const { error } = await supabase.from('tasks').update({ is_completed }).eq('id', id);
  if (error) throw new Error(error.message);
  */
  await new Promise(res => setTimeout(res, 200));
  mockDb = mockDb.map(t => t.id === id ? { ...t, is_completed } : t);
};

export const deleteTask = async (id: string) => {
  /*
  const { error } = await supabase.from('tasks').delete().eq('id', id);
  if (error) throw new Error(error.message);
  */
  await new Promise(res => setTimeout(res, 200));
  mockDb = mockDb.filter(t => t.id !== id);
};

export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });
}

export function useAddTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: insertTask,
    onMutate: async (newTaskParams) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(['tasks']);
      
      const optimisticTask: Task = {
        id: Math.random().toString(),
        title: newTaskParams.title || 'New Task',
        is_completed: false,
        weather_dependent: newTaskParams.weather_dependent || false,
        created_at: new Date().toISOString()
      };
      
      queryClient.setQueryData<Task[]>(['tasks'], old => [optimisticTask, ...(old || [])]);
      return { previousTasks };
    },
    onError: (err, newTodo, context) => {
      queryClient.setQueryData(['tasks'], context?.previousTasks);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useToggleTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, is_completed }: { id: string; is_completed: boolean }) => toggleTask(id, is_completed),
    onMutate: async ({ id, is_completed }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(['tasks']);
      
      queryClient.setQueryData<Task[]>(['tasks'], old => 
        old?.map(task => task.id === id ? { ...task, is_completed } : task)
      );
      return { previousTasks };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(['tasks'], context?.previousTasks);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(['tasks']);
      
      queryClient.setQueryData<Task[]>(['tasks'], old => old?.filter(task => task.id !== id));
      return { previousTasks };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(['tasks'], context?.previousTasks);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}
