import React, { useEffect, useState } from 'react';
import type { ThemePalette } from '../../data/themes';

interface DevopsAiWorkspaceProps {
  theme: ThemePalette;
}

type PaneId = 'logs' | 'k9s' | 'nano';

interface PodRow {
  ns: string;
  name: string;
  ready: string;
  status: 'Running' | 'Completed';
  restarts: number;
  cpu: string;
  mem: string;
  age: string;
}

const PODS: PodRow[] = [
  { ns: 'production', name: 'backend-api-7f9b8c-xk2m9', ready: '1/1', status: 'Running', restarts: 0, cpu: '42m', mem: '184Mi', age: '14d' },
  { ns: 'production', name: 'backend-api-7f9b8c-p91lt', ready: '1/1', status: 'Running', restarts: 0, cpu: '38m', mem: '176Mi', age: '14d' },
  { ns: 'production', name: 'gov-datahub-sync-5d4c2-q8r', ready: '1/1', status: 'Running', restarts: 1, cpu: '64m', mem: '248Mi', age: '9d' },
  { ns: 'production', name: 'postgres-primary-0', ready: '1/1', status: 'Running', restarts: 0, cpu: '112m', mem: '612Mi', age: '31d' },
  { ns: 'production', name: 'redis-cluster-0', ready: '1/1', status: 'Running', restarts: 0, cpu: '19m', mem: '94Mi', age: '31d' },
  { ns: 'ai-runtime', name: 'ollama-qwen25-3b-lora-0', ready: '1/1', status: 'Running', restarts: 0, cpu: '410m', mem: '2140Mi', age: '6d' },
  { ns: 'ai-runtime', name: 'whisper-sse-worker-6c8f', ready: '1/1', status: 'Running', restarts: 0, cpu: '145m', mem: '520Mi', age: '6d' },
  { ns: 'ingress', name: 'traefik-lb-84f9d-v77n2', ready: '1/1', status: 'Running', restarts: 0, cpu: '27m', mem: '88Mi', age: '42d' },
  { ns: 'kube-system', name: 'coredns-6799fbcd5-m4x21', ready: '1/1', status: 'Running', restarts: 0, cpu: '8m', mem: '34Mi', age: '42d' },
];

interface LogEntry {
  ts: string;
  svc: string;
  level: 'INFO' | 'OK' | 'WARN';
  msg: string;
}

const LOG_LINES: LogEntry[] = [
  { ts: '23:10:02', level: 'INFO', svc: 'kernel', msg: 'Linux version 6.12.3-cachyos (gcc 14.2.1) #1 SMP PREEMPT_DYNAMIC' },
  { ts: '23:10:05', level: 'INFO', svc: 'systemd', msg: 'Mounted /var/lib/rancher/k3s (xfs, rw, noatime).' },
  { ts: '23:10:08', level: 'OK', svc: 'wireguard', msg: 'wg0 interface up: 10.100.10.8/24 mtu=1420' },
  { ts: '23:10:11', level: 'INFO', svc: 'containerd', msg: 'Loaded snapshotter overlayfs for k3s.io/cri' },
  { ts: '23:10:14', level: 'OK', svc: 'etcd', msg: 'raft term 42 elected leader k3s-cp-1 (10.100.10.5)' },
  { ts: '23:10:18', level: 'INFO', svc: 'coredns', msg: 'CoreDNS-1.11.3 serving cluster.local on 10.43.0.10:53' },
  { ts: '23:10:21', level: 'INFO', svc: 'traefik-lb', msg: 'Listening on :80 and :443 (ACME HTTP-01 ready)' },
  { ts: '23:10:25', level: 'OK', svc: 'sealed-sec', msg: 'Fetched sealing public key from kube-system/sealed-secrets-key' },
  { ts: '23:10:28', level: 'INFO', svc: 'postgres-0', msg: 'database system is ready to accept connections (max_conn=200)' },
  { ts: '23:10:31', level: 'INFO', svc: 'redis-lock', msg: 'Cluster state ok: 3 slots covered, 0 failed nodes' },
  { ts: '23:10:35', level: 'INFO', svc: 'ollama', msg: 'GPU compute ready: CUDA 12.6 / Q4_K_M quantization enabled' },
  { ts: '23:10:38', level: 'OK', svc: 'whisper-sse', msg: 'Loaded faster-whisper-medium (int8_float16, 1.5GB)' },
  { ts: '23:10:41', level: 'INFO', svc: 'systemd', msg: 'Started k3s-agent.service - Lightweight Kubernetes Worker.' },
  { ts: '23:10:43', level: 'OK', svc: 'wireguard', msg: 'wg0 handshake completed with peer 10.100.10.1 (1.8ms RTT)' },
  { ts: '23:10:46', level: 'INFO', svc: 'haproxy-dmz', msg: '10.100.10.12:80 -> 10.100.10.8:30080 GET /healthz 200 (1.9ms)' },
  { ts: '23:10:49', level: 'INFO', svc: 'traefik-lb', msg: 'TLSv1.3 session resumed for api.internal.prod (HTTP/2)' },
  { ts: '23:10:52', level: 'OK', svc: 'sealed-sec', msg: 'Unsealed production/backend-api-secret (kubeseal-v0.27)' },
  { ts: '23:10:55', level: 'INFO', svc: 'postgres-0', msg: 'checkpoint complete: wrote 128 buffers (0.8%); 0 WAL file(s) added' },
  { ts: '23:10:58', level: 'INFO', svc: 'gov-datahub', msg: 'gRPC SyncBatch committed 42 records via mTLS (9.4ms)' },
  { ts: '23:11:01', level: 'INFO', svc: 'redis-lock', msg: 'Idempotency key settled: tx_99481a (TTL 60s)' },
  { ts: '23:11:03', level: 'OK', svc: 'cert-mgr', msg: 'Certificate internal-tls-prod valid for 64d 11h' },
  { ts: '23:11:05', level: 'INFO', svc: 'ollama', msg: 'POST /api/chat model=ruriru-qwen2.5-3b-lora 43.2 tok/s' },
  { ts: '23:11:08', level: 'INFO', svc: 'whisper-sse', msg: 'SSE stream chunk #194 transcribed (lang=ja, dur=0.41s)' },
  { ts: '23:11:10', level: 'WARN', svc: 'haproxy-dmz', msg: 'Slow upstream response on /v1/reports/export (312ms > 250ms)' },
  { ts: '23:11:12', level: 'INFO', svc: 'backend-api', msg: 'Worker pool #3 drained 16 queued webhook deliveries' },
  { ts: '23:11:14', level: 'OK', svc: 'k3s-worker', msg: 'Node 10.100.10.8 Ready • kubelet heartbeats nominal' },
  { ts: '23:11:17', level: 'INFO', svc: 'containerd', msg: 'Pulled ghcr.io/deriana/backend-api:v2.4.1 (cached layer)' },
  { ts: '23:11:19', level: 'INFO', svc: 'prometheus', msg: 'Scrape target k3s-production/pods completed (18 metrics, 4.2ms)' },
  { ts: '23:11:22', level: 'OK', svc: 'backup-cron', msg: 'pg_dump snapshot uploaded to minio://backups/2026-12-09.zst' },
  { ts: '23:11:25', level: 'INFO', svc: 'haproxy-dmz', msg: '10.100.10.12:443 -> 10.100.10.8:30080 POST /api/v2/sync 200 (6.3ms)' },
  { ts: '23:11:28', level: 'INFO', svc: 'ollama', msg: 'KV cache hit 91.4% • VRAM 2.1/4.0 GiB allocated' },
  { ts: '23:11:31', level: 'OK', svc: 'argo-cd', msg: 'Application backend-prod Synced & Healthy (rev 8a3f19c)' },
  { ts: '23:11:34', level: 'INFO', svc: 'redis-lock', msg: 'Pub/Sub channel hypr-telemetry active (3 subscribers)' },
  { ts: '23:11:37', level: 'INFO', svc: 'k3s-worker', msg: 'HPA backend-api current CPU=18% (target 70%, replicas 2/6)' },
  { ts: '23:11:40', level: 'INFO', svc: 'traefik-lb', msg: 'GET /api/v1/portfolio/projects 200 OK (3.1ms)' },
  { ts: '23:11:43', level: 'OK', svc: 'postgres-0', msg: 'Replication lag 0.00ms on replica postgres-read-1' },
  { ts: '23:11:46', level: 'INFO', svc: 'gov-datahub', msg: 'Batch #812 verified SHA-256 checksum across 1,024 rows' },
  { ts: '23:11:49', level: 'INFO', svc: 'ollama', msg: 'Model warm keep-alive reset (TTL 15m)' },
  { ts: '23:11:52', level: 'OK', svc: 'loki', msg: 'Flushed 4,280 log entries to chunk store (lz4, 98KB)' },
  { ts: '23:11:55', level: 'INFO', svc: 'haproxy-dmz', msg: 'Active sessions: 48 • 0 queued • 0 errors (5m window)' },
];

interface YamlLine {
  num: number;
  indent: number;
  key?: string;
  val?: string;
  isList?: boolean;
}

const YAML_LINES: YamlLine[] = [
  { num: 1, indent: 0, key: 'apiVersion', val: 'apps/v1' },
  { num: 2, indent: 0, key: 'kind', val: 'Deployment' },
  { num: 3, indent: 0, key: 'metadata', val: '' },
  { num: 4, indent: 2, key: 'name', val: 'backend-api' },
  { num: 5, indent: 2, key: 'namespace', val: 'production' },
  { num: 6, indent: 2, key: 'labels', val: '{ app: backend-api, tier: core }' },
  { num: 7, indent: 0, key: 'spec', val: '' },
  { num: 8, indent: 2, key: 'replicas', val: '2' },
  { num: 9, indent: 2, key: 'selector', val: '{ matchLabels: { app: backend-api } }' },
  { num: 10, indent: 2, key: 'template', val: '' },
  { num: 11, indent: 4, key: 'metadata', val: '{ labels: { app: backend-api } }' },
  { num: 12, indent: 4, key: 'spec', val: '' },
  { num: 13, indent: 6, key: 'containers', val: '' },
  { num: 14, indent: 8, isList: true, key: 'name', val: 'backend-api' },
  { num: 15, indent: 10, key: 'image', val: 'ghcr.io/deriana/backend-api:v2.4.1' },
  { num: 16, indent: 10, key: 'imagePullPolicy', val: 'IfNotPresent' },
  { num: 17, indent: 10, key: 'ports', val: '' },
  { num: 18, indent: 12, isList: true, key: 'containerPort', val: '8080' },
  { num: 19, indent: 10, key: 'envFrom', val: '' },
  { num: 20, indent: 12, isList: true, key: 'secretRef', val: '{ name: backend-api-secret }' },
  { num: 21, indent: 10, key: 'resources', val: '' },
  { num: 22, indent: 12, key: 'requests', val: '{ cpu: 50m, memory: 128Mi }' },
  { num: 23, indent: 12, key: 'limits', val: '{ cpu: 250m, memory: 512Mi }' },
  { num: 24, indent: 10, key: 'readinessProbe', val: '{ httpGet: { path: /readyz, port: 8080 } }' },
  { num: 25, indent: 10, key: 'livenessProbe', val: '{ httpGet: { path: /healthz, port: 8080 } }' },
  { num: 26, indent: 10, key: 'volumeMounts', val: '[{ name: tls-cert, mountPath: /etc/tls }]' },
  { num: 27, indent: 6, key: 'volumes', val: '[{ name: tls-cert, secret: { secretName: internal-tls } }]' },
  { num: 28, indent: 6, key: 'restartPolicy', val: 'Always' },
];

export const DevopsAiWorkspace: React.FC<DevopsAiWorkspaceProps> = ({ theme }) => {
  const [focusedPane, setFocusedPane] = useState<PaneId>('logs');
  const [selectedPod, setSelectedPod] = useState(0);
  const [logOffset, setLogOffset] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLogOffset((prev) => (prev + 1) % LOG_LINES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const orderedLogs = [
    ...LOG_LINES.slice(logOffset),
    ...LOG_LINES.slice(0, logOffset),
  ];

  const getPaneStyle = (id: PaneId): React.CSSProperties => {
    const isFocused = focusedPane === id;
    return {
      backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 68%, transparent)`,
      borderColor: isFocused
        ? theme.swatches[3]
        : `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)`,
      boxShadow: isFocused
        ? `0 14px 38px rgba(0,0,0,0.42), 0 0 18px ${theme.swatches[3]}2e`
        : '0 8px 24px rgba(0,0,0,0.28)',
      color: theme.swatches[4],
    };
  };

  return (
    <div className="fixed inset-x-3 top-12 bottom-3 z-20 grid grid-cols-1 lg:grid-cols-2 gap-2.5 pointer-events-auto">
      {/* LEFT PANE: Full-Height Live journalctl -f Stream */}
      <div
        onMouseEnter={() => setFocusedPane('logs')}
        onClick={() => setFocusedPane('logs')}
        style={getPaneStyle('logs')}
        className="h-full rounded-xl border backdrop-blur-md overflow-hidden flex flex-col font-mono-code text-[11px] min-h-0 transition-all duration-200"
      >
        <div className="px-3 py-1.5 border-b border-white/10 flex items-center justify-between text-[10px] shrink-0">
          <div className="flex items-center gap-2">
            <span
              className="px-1.5 py-0.5 rounded font-bold"
              style={{
                backgroundColor: `${theme.swatches[3]}33`,
                color: theme.swatches[3],
              }}
            >
              journalctl -f
            </span>
            <span className="opacity-70">cluster &amp; api stream • systemd-journald</span>
          </div>
          <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            live
          </span>
        </div>

        <div className="flex-1 px-3 py-2 space-y-1 overflow-y-auto overflow-x-hidden hypr-scroll text-[10.5px] leading-snug">
          {orderedLogs.map((log, idx) => (
            <div
              key={`${log.ts}-${log.svc}-${idx}`}
              className={`flex items-start gap-2 truncate px-1.5 py-0.5 rounded ${
                idx === orderedLogs.length - 1 ? 'bg-white/10' : ''
              }`}
            >
              <span className="opacity-55 shrink-0 tabular-nums">{log.ts}</span>
              <span
                className={`shrink-0 font-semibold w-11 ${
                  log.level === 'OK'
                    ? 'text-emerald-400'
                    : log.level === 'WARN'
                      ? 'text-amber-300'
                      : 'opacity-75'
                }`}
              >
                [{log.level}]
              </span>
              <span className="text-sky-300 shrink-0 w-24 truncate">[{log.svc}]</span>
              <span className="truncate">{log.msg}</span>
            </div>
          ))}
        </div>

        <div className="px-3 py-1.5 border-t border-white/10 flex items-center justify-between text-[10px] opacity-65 shrink-0">
          <span>Selected pod: {PODS[selectedPod].name}</span>
          <span>unit: k3s.service • follow: on</span>
        </div>
      </div>

      {/* RIGHT COLUMN: Top k9s + Bottom nano YAML */}
      <div className="h-full grid grid-rows-2 gap-2.5 min-h-0">
        {/* TOP-RIGHT PANE: k9s Kubernetes Cluster Monitor */}
        <div
          onMouseEnter={() => setFocusedPane('k9s')}
          onClick={() => setFocusedPane('k9s')}
          style={getPaneStyle('k9s')}
          className="rounded-xl border backdrop-blur-md overflow-hidden flex flex-col font-mono-code text-[11px] min-h-0 transition-all duration-200"
        >
          <div className="px-3 py-1.5 border-b border-white/10 flex items-center justify-between text-[10px] shrink-0">
            <div className="flex items-center gap-2">
              <span
                className="px-1.5 py-0.5 rounded font-bold"
                style={{
                  backgroundColor: `${theme.swatches[3]}33`,
                  color: theme.swatches[3],
                }}
              >
                k9s
              </span>
              <span className="opacity-65">ctx:</span>
              <span className="font-semibold">k3s-production</span>
              <span className="opacity-35">|</span>
              <span className="opacity-70">pods(all)</span>
            </div>
            <div className="flex items-center gap-3 opacity-85">
              <span>Nodes: 3 Ready</span>
              <span className="text-emerald-400 font-semibold">CPU 18%</span>
            </div>
          </div>

          <div className="px-3 py-1 border-b border-white/10 grid grid-cols-12 text-[10px] opacity-60 uppercase tracking-wider shrink-0">
            <span className="col-span-2">NS</span>
            <span className="col-span-5">Name</span>
            <span className="col-span-2 text-center">Status</span>
            <span className="col-span-1 text-right">CPU</span>
            <span className="col-span-2 text-right">Mem</span>
          </div>

          <div className="flex-1 px-2 py-1 overflow-y-auto overflow-x-hidden hypr-scroll space-y-0.5">
            {PODS.map((pod, idx) => {
              const active = idx === selectedPod;
              return (
                <button
                  key={pod.name}
                  type="button"
                  onMouseEnter={() => setSelectedPod(idx)}
                  onClick={() => setSelectedPod(idx)}
                  className={`w-full grid grid-cols-12 items-center px-2 py-0.5 rounded text-left transition-colors ${
                    active ? 'border' : 'hover:bg-white/5'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: `${theme.swatches[3]}2e`,
                          borderColor: `${theme.swatches[3]}66`,
                        }
                      : undefined
                  }
                >
                  <span className="col-span-2 truncate text-sky-300">{pod.ns}</span>
                  <span className="col-span-5 truncate font-medium">{pod.name}</span>
                  <span className="col-span-2 text-center text-emerald-400 font-semibold">
                    {pod.status}
                  </span>
                  <span className="col-span-1 text-right tabular-nums opacity-85">{pod.cpu}</span>
                  <span className="col-span-2 text-right tabular-nums opacity-85">{pod.mem}</span>
                </button>
              );
            })}
          </div>

          <div className="px-3 py-1 border-t border-white/10 flex items-center justify-between text-[10px] opacity-65 shrink-0">
            <span>&lt;l&gt; logs • &lt;d&gt; describe • &lt;s&gt; shell</span>
            <span>{PODS.length} pods</span>
          </div>
        </div>

        {/* BOTTOM-RIGHT PANE: nano YAML Manifest Editor */}
        <div
          onMouseEnter={() => setFocusedPane('nano')}
          onClick={() => setFocusedPane('nano')}
          style={getPaneStyle('nano')}
          className="rounded-xl border backdrop-blur-md overflow-hidden flex flex-col font-mono-code text-[11px] min-h-0 transition-all duration-200"
        >
          <div className="px-3 py-1.5 border-b border-white/10 bg-white/5 flex items-center justify-between text-[10px] shrink-0">
            <span className="opacity-75 font-semibold">GNU nano 8.2</span>
            <span className="font-semibold">manifests/05-backend-deployment.yaml</span>
            <span className="text-amber-300 font-semibold">Modified</span>
          </div>

          <div className="flex-1 px-3 py-1.5 overflow-y-auto overflow-x-hidden hypr-scroll space-y-0.5 text-[10.5px]">
            {YAML_LINES.map((line) => (
              <div key={line.num} className="flex items-center gap-2.5 leading-tight">
                <span className="w-5 text-right opacity-35 select-none tabular-nums shrink-0">
                  {line.num}
                </span>
                <span className="truncate whitespace-pre">
                  {' '.repeat(line.indent)}
                  {line.isList && <span className="opacity-65">- </span>}
                  {line.key && <span className="text-sky-300">{line.key}</span>}
                  {line.key && <span className="opacity-65">: </span>}
                  {line.val && (
                    <span
                      className={
                        /^\d+$/.test(line.val)
                          ? 'text-amber-300'
                          : line.val.startsWith('{')
                            ? 'opacity-80'
                            : 'text-emerald-300'
                      }
                    >
                      {line.val}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>

          <div className="px-3 py-1 border-t border-white/10 bg-white/5 flex items-center justify-between text-[10px] opacity-75 shrink-0">
            <div className="flex items-center gap-3">
              <span>
                <span className="px-1 rounded bg-white/15 font-semibold">^G</span> Help
              </span>
              <span>
                <span className="px-1 rounded bg-white/15 font-semibold">^O</span> Write Out
              </span>
              <span>
                <span className="px-1 rounded bg-white/15 font-semibold">^W</span> Where Is
              </span>
              <span>
                <span className="px-1 rounded bg-white/15 font-semibold">^X</span> Exit
              </span>
            </div>
            <span>YAML • UTF-8</span>
          </div>
        </div>
      </div>
    </div>
  );
};
