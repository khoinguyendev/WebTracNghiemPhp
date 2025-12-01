import Button from "../components/ui/button";

export default function TakeTestManager() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Take Tests</h2>
        <div className="flex items-center gap-2">
          <Button>New Test Session</Button>
          <Button variant="secondary">Import</Button>
        </div>
      </div>
      <div className="rounded-md border border-border p-4 bg-card">
        <p className="text-sm text-muted-foreground">No sessions yet. Create or import to get started.</p>
      </div>
    </div>
  );
}


