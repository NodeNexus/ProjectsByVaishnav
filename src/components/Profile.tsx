import type { Config } from '../hooks/useConfig';

const card = 'bg-white border border-[rgba(33,34,38,0.06)] rounded-[36px] p-8';
const heading = 'font-sans font-[450] text-3xl md:text-5xl lg:text-[42px] leading-[1.04] tracking-[-0.017em] text-[#121317] mb-4';
const eyebrow = 'text-[12px] text-[#45474D] mb-3 uppercase tracking-widest font-medium';
const section = 'px-6 md:px-16 lg:px-24 py-[96px] border-t border-[rgba(33,34,38,0.06)]';

export function About({ config }: { config: Config }) {
  return (
    <section id="about" className={section}>
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <p className={eyebrow}>// About</p>
          <h2 className={heading}>From circuit to software.</h2>
          <p className="text-[17.5px] text-[#45474D] leading-[1.55] mb-8">{config.about}</p>
          <div className="flex flex-col gap-5">
            {config.skills?.map(s => (
              <div key={s.group}>
                <h3 className="text-[13px] font-medium text-[#121317] mb-2">{s.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map(i => (
                    <span key={i} className="bg-white border border-[rgba(33,34,38,0.1)] rounded-full px-3.5 py-1.5 text-[13px]">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {config.timeline?.map(t => (
            <article key={t.title} className={card}>
              <p className={eyebrow}>{t.when}</p>
              <h3 className="text-[20px] font-[450] text-[#121317] leading-snug">{t.title}</h3>
              <p className="text-[14px] font-medium text-[#45474D] mt-1">{t.place}</p>
              <p className="text-[14.5px] text-[#45474D] mt-3">{t.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Credentials({ config }: { config: Config }) {
  return (
    <section id="patents" className={section}>
      <div className="max-w-[1400px] mx-auto w-full">
        <p className={eyebrow}>// Recognition</p>
        <h2 className={heading + ' mb-10'}>Patents and achievements.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {config.patents?.map(p => (
            <article key={p.title} className={card + ' flex flex-col gap-3'}>
              <span className="self-start bg-[#121317] text-white rounded-full px-3 py-1 text-[11px] uppercase tracking-wider">{p.kind}</span>
              <h3 className="text-[18px] font-[450] text-[#121317] leading-snug">{p.title}</h3>
              {p.detail && <p className="text-[13px] text-[#45474D] mt-auto">{p.detail}</p>}
            </article>
          ))}
        </div>
        <ul className={card + ' mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3'}>
          {config.achievements?.map(a => (
            <li key={a} className="text-[15px] text-[#45474D] flex gap-3"><span aria-hidden="true">■</span>{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
