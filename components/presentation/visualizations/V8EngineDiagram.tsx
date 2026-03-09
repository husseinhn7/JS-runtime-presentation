export default function V8EngineDiagram() {
  return (
    <div className="flex justify-center items-center h-80">
      <div className="relative w-full max-w-md">
        {/* V8 Engine Container */}
        <div className="border-2 border-primary/50 rounded-xl p-8 bg-primary/5 backdrop-blur-sm">
          {/* V8 Logo / Label */}
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-primary/80 font-mono">V8</div>
            <p className="text-sm text-muted-foreground mt-2">JavaScript Engine</p>
          </div>

          {/* Internal Components */}
          <div className="space-y-4">
            {/* Call Stack */}
            <div className="bg-card/50 border border-primary/40 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-primary mb-2">Call Stack</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="text-xs font-mono">function calls</div>
                <div className="text-xs font-mono">execution context</div>
              </div>
            </div>

            {/* Memory Heap */}
            <div className="bg-card/50 border border-primary/40 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-primary mb-2">Memory Heap</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="text-xs font-mono">objects & data</div>
                <div className="text-xs font-mono">garbage collection</div>
              </div>
            </div>
          </div>

          {/* Note about Web APIs */}
          <div className="mt-6 pt-4 border-t border-primary/30">
            <p className="text-xs text-muted-foreground text-center">
              <span className="text-accent">Web APIs</span> live outside V8 in the browser
            </p>
          </div>
        </div>

        {/* External APIs annotation */}
        <div className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-28">
          <div className="space-y-2 text-xs">
            <div className="bg-accent/10 border border-accent/30 rounded px-2 py-1 text-accent">
              setTimeout
            </div>
            <div className="bg-accent/10 border border-accent/30 rounded px-2 py-1 text-accent">
              fetch
            </div>
            <div className="bg-accent/10 border border-accent/30 rounded px-2 py-1 text-accent">
              DOM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
