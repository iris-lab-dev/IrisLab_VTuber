export function Monitoring() {
  const logEntries = [
    { time: "10:42:01", level: "INFO", levelClass: "text-primary", message: "Initializing daemon process..." },
    { time: "10:42:02", level: "INFO", levelClass: "text-primary", message: "Loading config from /etc/nexus/core.yml" },
    { time: "10:42:02", level: "SUCCESS", levelClass: "text-green-500", message: "Connection established to us-east-1" },
    { time: "10:42:03", level: "INFO", levelClass: "text-primary", message: "Mounting volume vol-0a1b2c3d" },
    { time: "10:42:05", level: "WARN", levelClass: "text-yellow-500", message: "High latency detected on node-14 (120ms)" },
    { time: "10:42:05", level: "INFO", levelClass: "text-primary", message: "Auto-scaling group triggered. +2 instances." },
    { time: "10:42:08", level: "SUCCESS", levelClass: "text-green-500", message: "New instances healthy. Traffic routed." },
    { time: "10:42:12", level: "INFO", levelClass: "text-primary", message: "Running health checks..." },
    { time: "10:42:15", level: "INFO", levelClass: "text-primary", message: "Snapshot created: snap-0f9e8d7c" },
    { time: "10:42:18", level: "INFO", levelClass: "text-primary", message: "Garbage collection started" },
    { time: "10:42:20", level: "SUCCESS", levelClass: "text-green-500", message: "GC completed in 45ms" },
  ]

  return (
    <div className="w-full border-b border-border bg-surface">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* Left content */}
        <div className="p-8 md:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border">
          <div className="font-mono text-xs text-primary mb-4">● LIVE MONITORING</div>
          <h2 className="text-3xl font-medium text-white mb-6">Visual Infrastructure Mapping</h2>
          <p className="text-gray-500 mb-8 max-w-md">
            See your entire stack in one view. Monitor health, latency, and throughput with zero lag. Our engine processes 1M+ events per second.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-border p-4 bg-background">
              <div className="text-xs text-gray-500 font-mono mb-1">UPTIME</div>
              <div className="text-2xl text-white font-mono">99.99%</div>
            </div>
            <div className="border border-border p-4 bg-background">
              <div className="text-xs text-gray-500 font-mono mb-1">LATENCY</div>
              <div className="text-2xl text-white font-mono">12ms</div>
            </div>
          </div>
        </div>
        
        {/* Right terminal */}
        <div className="bg-background p-8 md:p-12 relative overflow-hidden flex flex-col font-mono text-xs">
          <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
            <div className="size-2 rounded-full bg-red-500/50" />
            <div className="size-2 rounded-full bg-yellow-500/50" />
            <div className="size-2 rounded-full bg-green-500/50" />
            <span className="ml-auto text-gray-600">server.log</span>
          </div>
          <div className="space-y-2 text-gray-500 opacity-80 overflow-hidden h-[300px]">
            {logEntries.map((entry, index) => (
              <div key={index} className="flex gap-4">
                <span className="text-gray-700">{entry.time}</span>
                <span className={entry.levelClass}>{entry.level}</span>
                <span>{entry.message}</span>
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
        </div>
      </div>
    </div>
  )
}
