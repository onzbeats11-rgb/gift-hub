export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Glow background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(183,0,255,0.18),transparent_25%),radial-gradient(circle_at_80%_30%,rgba(255,0,128,0.16),transparent_28%),radial-gradient(circle_at_50%_80%,rgba(0,132,255,0.12),transparent_30%)] blur-3xl" />
      </div>

      {/* HERO */}
      <section className="min-h-screen flex items-center px-5 py-12">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-block px-5 py-3 rounded-full border border-white/15 bg-white/5 font-bold mb-6 shadow-[0_0_25px_rgba(255,0,153,0.12)]">
              🔥 PACK C/20 BEATS • R$20
            </div>

            <h1 className="text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.92] font-extrabold uppercase mb-5 tracking-wide">
              <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(255,0,170,0.35)]">
                11
              </span>
              <br />
              PACK DE
              <br />
              20 BEATS
            </h1>

            <p className="text-zinc-300 text-lg leading-8 max-w-xl mx-auto lg:mx-0 mb-8">
              Pack com 20 beats prontos pra gravar. Ideal pra trap, drill,
              rage e sonoridade pesada. Escute as prévias e me chama direto no
              WhatsApp.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-7">
              <a
                href="https://wa.me/5512999999999?text=Salve%2C%20quero%20comprar%20o%20pack%20de%2020%20beats"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-green-500 to-green-400 shadow-[0_0_30px_rgba(37,211,102,0.25)] hover:-translate-y-1 hover:scale-[1.02] transition"
              >
                Comprar no WhatsApp
              </a>

              <a
                href="#previews"
                className="px-7 py-4 rounded-2xl font-bold text-white bg-white/5 border border-white/10 hover:-translate-y-1 hover:scale-[1.02] transition"
              >
                Ouvir prévias
              </a>
            </div>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                🎧 20 Beats
              </div>
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                📁 Licença .WAV
              </div>
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                🚀 Uso em plataformas
              </div>
              <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm">
                🧾 Créditos: EleventhBeat
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="w-full max-w-[520px] h-[420px] rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_0_40px_rgba(172,59,255,0.2),0_0_80px_rgba(255,0,128,0.12)] relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,0,170,0.18),transparent_22%),radial-gradient(circle_at_70%_40%,rgba(0,195,255,0.14),transparent_24%),radial-gradient(circle_at_50%_80%,rgba(162,0,255,0.16),transparent_26%)] blur-2xl" />

              <div className="relative z-10 text-center px-6">
                <div className="text-[clamp(5rem,12vw,8rem)] font-black uppercase leading-none bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,0,170,0.25)]">
                  11
                </div>

                <p className="mt-4 text-zinc-300 text-lg tracking-[0.2em] uppercase">
                  Pack C/20
                </p>

                <div className="mt-6 flex justify-center gap-3 flex-wrap">
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-black/20 text-sm text-zinc-200">
                    Trap
                  </span>
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-black/20 text-sm text-zinc-200">
                    Drill
                  </span>
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-black/20 text-sm text-zinc-200">
                    Rage
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PREVIEWS */}
      <section id="previews" className="px-5 py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-[clamp(2rem,5vw,3rem)] font-extrabold uppercase mb-3">
            Escute as prévias
          </h2>

          <p className="text-center text-zinc-300 max-w-2xl mx-auto leading-8 mb-10">
            A playlist oficial do pack está no SoundCloud. Clique abaixo para
            ouvir todas as prévias.
          </p>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 md:p-12 text-center shadow-[0_0_30px_rgba(255,85,0,0.08),0_0_50px_rgba(162,0,255,0.1)]">
            <div className="text-6xl mb-5">🎵</div>

            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ouvir playlist no SoundCloud
            </h3>

            <p className="text-zinc-300 leading-8 max-w-2xl mx-auto mb-8">
              Toque todas as prévias do pack direto na playlist oficial e volte
              aqui pra fechar no WhatsApp.
            </p>

            <a
              href="https://soundcloud.com/onz-11/sets/11-pct-c-20-eleventh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-orange-500 to-pink-500 shadow-[0_0_30px_rgba(255,85,0,0.25)] hover:-translate-y-1 hover:scale-[1.02] transition"
            >
              Abrir playlist
            </a>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-5 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-[clamp(2rem,5vw,3rem)] font-extrabold uppercase mb-3">
            O que vem no pack
          </h2>
          <p className="text-center text-zinc-300 max-w-2xl mx-auto leading-8 mb-10">
            Tudo pensado pra você já pegar, gravar e lançar.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-[24px] p-7 shadow-[0_0_25px_rgba(255,0,170,0.07)]">
              <h3 className="text-xl font-bold mb-3">20 beats selecionados</h3>
              <p className="text-zinc-300 leading-7">
                Beats escolhidos pra manter identidade e qualidade no pack, sem
                faixa jogada só pra encher volume.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[24px] p-7 shadow-[0_0_25px_rgba(255,0,170,0.07)]">
              <h3 className="text-xl font-bold mb-3">Pronto pra artista</h3>
              <p className="text-zinc-300 leading-7">
                Sons feitos pra facilitar composição, refrão, verso e
                performance, sem precisar ficar caçando ideia em beat vazio.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[24px] p-7 shadow-[0_0_25px_rgba(255,0,170,0.07)]">
              <h3 className="text-xl font-bold mb-3">Licença simples</h3>
              <p className="text-zinc-300 leading-7">
                Você pode usar, subir nas plataformas e lançar seu som. Só
                precisa creditar <strong>EleventhBeat</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[clamp(2rem,5vw,3.4rem)] font-extrabold uppercase mb-4">
            Curtiu os beats?
          </h2>
          <p className="text-zinc-300 leading-8 mb-8 max-w-2xl mx-auto">
            Me chama no WhatsApp e garante seu pack com 20 beats.
          </p>

          <a
            href="https://wa.me/5512999999999?text=Salve%2C%20quero%20comprar%20o%20pack%20de%2020%20beats"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-green-500 to-green-400 shadow-[0_0_30px_rgba(37,211,102,0.25)] hover:-translate-y-1 hover:scale-[1.02] transition"
          >
            Chamar agora no WhatsApp
          </a>
        </div>
      </section>

      <footer className="text-center text-zinc-500 text-sm pb-10 px-5">
        © 2026 EleventhBeat — Todos os direitos reservados
      </footer>
    </main>
  );
}