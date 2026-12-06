export function WatercolorBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="wash-blob drift-a -top-48 -right-48 h-[44rem] w-[44rem]"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(185,223,245,0.9), rgba(185,223,245,0) 68%)',
        }}
      />
      <div
        className="wash-blob drift-b top-[16%] -left-56 h-[38rem] w-[38rem]"
        style={{
          background:
            'radial-gradient(circle at 60% 40%, rgba(247,198,220,0.85), rgba(247,198,220,0) 68%)',
        }}
      />
      <div
        className="wash-blob drift-a top-[58%] -right-40 h-[34rem] w-[34rem]"
        style={{
          background:
            'radial-gradient(circle at 40% 55%, rgba(247,198,220,0.7), rgba(247,198,220,0) 70%)',
        }}
      />
      <div
        className="wash-blob drift-b top-[82%] left-[8%] h-[30rem] w-[30rem]"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(185,223,245,0.65), rgba(185,223,245,0) 70%)',
        }}
      />
      <div className="paper-grain" />
    </div>
  )
}
