export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-1000">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Configure your account and dashboard preferences.</p>
      </div>
      
      <div className="grid gap-6 max-w-2xl">
        <div className="p-6 rounded-2xl border bg-card shadow-sm space-y-4">
           <h3 className="font-bold text-lg">General</h3>
           <div className="flex justify-between items-center text-sm">
             <span>Temperature Module</span>
             <span className="text-muted-foreground font-medium">Celsius ( °C )</span>
           </div>
           <div className="flex justify-between items-center text-sm border-t pt-4">
             <span>Time Format</span>
             <span className="text-muted-foreground font-medium">24 Hour</span>
           </div>
        </div>

        <div className="p-6 rounded-2xl border bg-card shadow-sm space-y-4">
           <h3 className="font-bold text-lg">Account</h3>
           <div className="flex justify-between items-center text-sm">
             <span>API Integration</span>
             <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-500 font-bold text-[10px] uppercase">Active</span>
           </div>
        </div>
      </div>
    </div>
  );
}
