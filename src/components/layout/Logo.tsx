export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={42} height={42} />

      <div>
        <span className="font-display block text-3xl leading-none font-semibold tracking-[0.18em]">
          CLAY
        </span>

        <span className="text-muted block text-[9px] tracking-[0.16em] uppercase">
          The pottery studio
        </span>
      </div>
    </div>
  )
}
