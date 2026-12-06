export default function LoadBalanceIndicator() {
  return (
    <div
      role="img"
      aria-label="Indicador visual de balanceamento de carga"
      title="Indicador visual de balanceamento de carga"
      className="inline-flex items-center gap-2 rounded-full border border-green/20 bg-green-light px-2.5 py-1.5 text-green"
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-70 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2.5 rounded-full bg-green shadow-[0_0_10px_rgba(55,160,102,0.8)]" />
      </span>
      <span className="hidden text-[11px] font-semibold sm:inline">
        Balanceamento de carga
      </span>
    </div>
  )
}
