const marks = [
  ["EGN", "logo-egn_eb2a0b16.png"],
  ["TEDx", "logo-tedx_7667f441.png"],
  ["Harper’s BAZAAR", "logo-bazaar_c7cf4a47.png"],
  ["South China Morning Post", "logo-scmp_638446ca.png"],
  ["RTHK", "logo-rthk_12f18f03.jpg"],
  ["Multicultural Inclusion Network", "min-vodafone.jpg"],
];

export default function LogoBar() {
  return (
    <section className="py-7 border-b border-stone-200 text-center">
      <div className="container">
        <h2 className="text-xs tracking-[0.16em] uppercase text-stone-600" style={{fontFamily:"var(--font-body)"}}>Selected stages, collaborations &amp; media</h2>
        <div className="grid grid-cols-3 lg:grid-cols-6 items-center gap-x-5 gap-y-2 my-5">
          {marks.map(([name,file]) => <div key={file}>
            <img alt={name} src={"/media/"+file} className="mx-auto max-w-full w-40 h-12 md:h-16 object-contain" />
            {file === "min-vodafone.jpg" && <div className="text-xs font-semibold text-red-700">Vodafone UK</div>}
          </div>)}
        </div>
        <div className="border-t border-stone-200 pt-4 flex flex-wrap justify-center items-center gap-x-7 gap-y-3">
          <span className="text-xs tracking-wider uppercase text-stone-600">Women in Construction · 29 Jan 2027 · Hosts</span>
          {["Mace Consult", "Buro Happold", "Secretariat"].map(name =>
            <span key={name} className="font-semibold text-stone-800">{name}</span>)}
        </div>
      </div>
    </section>
  );
}
