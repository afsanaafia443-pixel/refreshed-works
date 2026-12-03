import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "HisabBondhu — আয় বুঝে ব্যয় করো" }] }),
  staticData: { importedDocument: { html: { "dir": "ltr", "lang": "en-US" }, body: { "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="main">
        <div className="framer-BMWnd framer-ZwDCC framer-O9v1N framer-YSulK framer-72rtr7 items-center flex-col flex-nowrap content-center justify-start [gap:0px] [overflow:var(--overflow-clip-fallback,clip)] [min-height:100vh]" style={{ width: "auto" }}>
          <div className="framer-z878nd items-start flex-none flex-col flex-nowrap gap-[28px] max-w-[1120px] [place-content:flex-start] [@media(max-width:809.98px)]:[order:0] [@media(min-width:810px)_and_(max-width:1199.98px)]:[order:0]">
            <ImportedDivNavigation />
            <div className="framer-12atqn2 items-center gap-[20px] content-center justify-start">
              <div className="framer-1rsya90 items-start gap-[22px] [place-content:flex-start]">
                <div className="framer-bm1e43 transform-none" data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties} dir="auto">
                    <span className="framer-text" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties}>YOUR MONEY. YOUR PEACE OF MIND.</span>
                  </p>
                </div>
                <div className={isMobile ? "ssr-variant hidden-1ks59as hidden-72rtr7" : "ssr-variant"}>
                  <div className="framer-1ol97d6" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h2 className="framer-text" style={{ "--framer-font-family": "\"Hind Siliguri\"", "--framer-font-open-type-features": "'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on", "--framer-font-size": "70px", "--framer-font-style": "normal", "--framer-font-variation-axes": "normal", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.02em", "--framer-line-height": "1.24em", "--framer-text-alignment": "start", "--framer-text-color": "var(--token-yHQvDO95A)", "--framer-text-decoration": "none", "--framer-text-stroke-color": "initial", "--framer-text-stroke-width": "initial", "--framer-text-transform": "none" } as CSSProperties} dir="auto" data-site-import-responsive="28">
                      <span className="framer-text" style={{ "--framer-font-family": "\"Inter\"", "--framer-font-size": "70px", "--framer-font-style": "normal", "--framer-font-variation-axes": "normal", "--framer-font-weight": "600", "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties} data-site-import-responsive="29">আয় বুঝে ব্যয় করো</span>
                    </h2>
                  </div>
                </div>
                <div className="framer-1sn8u00 transform-none" data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">A little clarity. A lot more possibility.</p>
                </div>
                <div className="framer-1pgywn4 max-w-[400px] transform-none" data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-1m99ice" dir="auto">Track your income, control your expenses and grow your savings.</p>
                </div>
                <div className="framer-11o8szp items-start flex-none flex-row flex-nowrap [place-content:flex-start]">
                  <a className="framer-yzbc4a framer-lux5qc items-start flex-none flex-row flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" href="/#dashboard">
                    <div className="framer-1upthvr transform-none" data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-color": "var(--token-MKy_5c2Z7)" } as CSSProperties} dir="auto">
                        <span className="framer-text" style={{ "--framer-text-color": "var(--token-MKy_5c2Z7)" } as CSSProperties}>Get Started</span>
                      </p>
                    </div>
                  </a>
                  <a className="framer-18l46m1 framer-lux5qc items-start flex-none flex-row flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true" href="/#features">
                    <div className="framer-noqeug transform-none" data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties} dir="auto">
                        <span className="framer-text" style={{ "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties}>Explore Features</span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className="framer-1887dtg transform-none" data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-mod7ct" dir="auto">Free to explore · No card needed · Made for Bangladesh</p>
                </div>
              </div>
              <ImportedDivInteractiveGoldenWallet />
            </div>
          </div>
          <ImportedDivDashboardSection />
          <ImportedDivFeaturesSection />
          <div className="framer-vvowb0 items-center flex-none flex-col flex-nowrap gap-[20px] max-w-[1056px] content-center justify-start [@media(max-width:809.98px)]:[order:3] [@media(min-width:810px)_and_(max-width:1199.98px)]:[order:3]">
            <div className="framer-1jy00k6 transform-none" data-framer-component-type="RichTextContainer">
              <h2 className="framer-text" style={{ "--framer-font-family": "\"Hind Siliguri\"", "--framer-font-open-type-features": "'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on", "--framer-font-size": "36px", "--framer-font-style": "normal", "--framer-font-variation-axes": "normal", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.02em", "--framer-line-height": "1.3em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-yHQvDO95A)", "--framer-text-decoration": "none", "--framer-text-stroke-color": "initial", "--framer-text-stroke-width": "initial", "--framer-text-transform": "none" } as CSSProperties} dir="auto">
                <span className="framer-text" style={{ "--framer-font-size": "36px" } as CSSProperties}>A better relationship with money starts here.</span>
              </h2>
            </div>
            <div className="framer-sf269v transform-none" data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-alignment": "center" } as CSSProperties} dir="auto">Less stress. More savings. A friend for every taka.</p>
            </div>
            <a className="framer-13oe261 framer-lux5qc items-start flex-none flex-row flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" href="/#dashboard">
              <div className="framer-1nncsxr transform-none" data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-color": "var(--token-MKy_5c2Z7)" } as CSSProperties} dir="auto">
                  <span className="framer-text" style={{ "--framer-text-color": "var(--token-MKy_5c2Z7)" } as CSSProperties}>Explore the demo</span>
                </p>
              </div>
            </a>
          </div>
          <div className="framer-15qy8w1 items-start gap-[16px] max-w-[1120px] [place-content:flex-start] [@media(max-width:809.98px)]:[order:4] [@media(min-width:810px)_and_(max-width:1199.98px)]:[order:4]">
            <div className="framer-eolray transform-none" data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-y6ejpa" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties} dir="auto">
                <span className="framer-text" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties}>hisabBondhu.</span>
              </p>
            </div>
            <div className="framer-tz9s2k transform-none" data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-alignment": "right" } as CSSProperties} dir="auto">© 2026 HisabBondhu. Made for a more mindful tomorrow.</p>
            </div>
          </div>
        </div>
        <div id="overlay" />
      </div>
      <div className="justify-end [bottom:0px] [z-index:calc(var(--infinity,2147480000))]" id="__framer-badge-container">
        <a className="framer-6jWyo framer-n0ccwk framer-bmpgw8 gap-[10px] [overflow:visible] will-change-transform [opacity:1] transform-none" style={{ pointerEvents: "auto" }} href="https://www.framer.com" rel="noopener" title="Create a free website with Framer, the website builder loved by startups, designers and agencies.">
          <div className="framer-13yxzio flex-none [inset:1px] [overflow:hidden] [will-change:var(--framer-will-change-override,transform)] [border-radius:10px] [box-shadow:rgba(0,_0,_0,_0.17)_0px_0.602187px_1.56569px_-1.5px,_rgba(0,_0,_0,_0.14)_0px_2.28853px_5.95019px_-3px,_rgba(0,_0,_0,_0.02)_0px_10px_26px_-4.5px] [opacity:1]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
          <div className="framer-19yaanm items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start [left:50%] [overflow:visible] [top:50%] [transform:translate(-50%,_-50%)] [opacity:1]">
            <div className="framer-1kflzx5 flex-none [overflow:visible] [opacity:1]">
              <div className="framer-hcsc7 framer-e50co aspect-[0.6/1] flex-none top-[-2px] [left:50%] [transform:translateX(-50%)] [opacity:1]" style={{ "--1bd4d3i": "rgb(0, 0, 0)" } as CSSProperties} />
            </div>
            <p className="[transform:scale(0.001)]" style={{ position: "absolute" }}>Create a free website with Framer, the website builder loved by startups, designers and agencies.</p>
            <div className="framer-g7oZR framer-1um7t9d aspect-[9.7/1] flex-none [opacity:1]" style={{ "--1bd4d3i": "rgb(0, 0, 0)" } as CSSProperties} />
          </div>
          <div className="framer-j4ugry flex-none [inset:0px] [overflow:visible] [mask:linear-gradient(rgba(0,_0,_0,_0)_65%,_rgb(0,_0,_0)_100%)] [border-radius:11px] [box-shadow:rgb(0,_0,_0)_0px_0px_0px_1px_inset] [opacity:0.06]" />
          <div className="framer-jnuwbw flex-none [inset:0px] [overflow:visible] [border-radius:11px] [box-shadow:rgb(0,_0,_0)_0px_0px_0px_1px_inset] [opacity:0.04]" />
        </a>
      </div>
      <div className="[overflow:hidden] [bottom:0px] [left:0px] [z-index:0] [contain:strict]" style={{ position: "absolute", width: "0px", height: "0px" }} id="svg-templates" aria-hidden="true" />
      <div className="items-center gap-[8px] [z-index:calc(2.14748e+09)] right-[10px] top-[calc(-15px_+_50vh)] [transform:translate(0px,_0px)] [transition:transform_100ms_cubic-bezier(0.2,_0,_0,_1)]" style={{ cursor: "pointer" }} id="__framer-editorbar-container" dir="ltr">
        <span className="select-none [flex-shrink:0] [opacity:0] [transition:opacity_0.4s_ease-out] right-[40px]" aria-label="Edit Framer Content" id="__framer-editorbar-label">Edit Content</span>
        <button className="items-center justify-center" type="button" aria-labelledby="__framer-editorbar-label" id="__framer-editorbar-button">
          <svg role="presentation" xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none">
            <path d="M1 9.414a1 1 0 0 1 .293-.707l7.469-7.469a1.75 1.75 0 0 1 2.476 0l1.524 1.524a1.75 1.75 0 0 1 0 2.476l-7.469 7.469a1 1 0 0 1-.707.293H2a1 1 0 0 1-1-1zM11.5 6.5l-4-4" fill="transparent" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </>
  );
}

function ImportedDivNavigation() {
  return (
    <div className="framer-1dez22f items-center flex-none flex-row flex-nowrap gap-[32px] content-center justify-start">
      <div className="framer-1gli40w transform-none" data-framer-component-type="RichTextContainer">
        <p className="framer-text framer-styles-preset-y6ejpa" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties} dir="auto">
          <span className="framer-text" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties}>hisabBondhu.</span>
        </p>
      </div>
      <div className="framer-uo2udl items-start flex-none flex-row flex-nowrap gap-[28px] [place-content:flex-start]">
        <a className="framer-gtxrr5 framer-lux5qc items-start flex-none flex-row flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true" href="/#features">
          <div className="framer-btlaqm transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties}>Features</span>
            </p>
          </div>
        </a>
        <a className="framer-magpu2 framer-lux5qc items-start flex-none flex-row flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true" href="/#dashboard">
          <div className="framer-16eisd0 transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-yHQvDO95A)" } as CSSProperties}>Live demo</span>
            </p>
          </div>
        </a>
      </div>
      <a className="framer-1t1ys7p framer-lux5qc items-start flex-none flex-row flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" href="/#dashboard">
        <div className="framer-ukn7w6 transform-none" data-framer-component-type="RichTextContainer">
          <p className="framer-text framer-styles-preset-1m99ice" style={{ "--framer-text-color": "var(--token-MKy_5c2Z7)" } as CSSProperties} dir="auto">
            <span className="framer-text" style={{ "--framer-text-color": "var(--token-MKy_5c2Z7)" } as CSSProperties}>Get Started</span>
          </p>
        </div>
      </a>
    </div>
  );
}

function ImportedDivInteractiveGoldenWallet() {
  return (
    <div className="framer-ubdztz items-center gap-[16px] place-content-center [overflow:visible]">
      <div className="framer-1iyrgz1-container flex-none" {...({ name: "Golden wallet · move and click" } as any)}>
        <div className="items-center justify-center [perspective:1100px]" style={{ height: "100%", width: "100%", position: "relative", display: "flex", background: "radial-gradient(rgb(228, 242, 222) 0%, rgb(244, 248, 237) 40%, transparent 70%)" }}>
          <div className="[transform:rotate(-20deg)]" style={{ position: "absolute", width: "88%", height: "80%", border: "1px solid rgb(220, 232, 214)", borderRadius: "50%", pointerEvents: "none" }} aria-hidden="true" />
          <div className="[transform:rotate(20deg)]" style={{ position: "absolute", width: "70%", height: "68%", border: "1px solid rgb(225, 233, 217)", borderRadius: "50%", pointerEvents: "none" }} aria-hidden="true" />
          <div className="[opacity:0.35] will-change-transform" style={{ position: "absolute", width: "75%", height: "72%", background: "radial-gradient(rgba(241, 213, 130, 0.23), transparent 68%)", borderRadius: "50%", pointerEvents: "none" }} aria-hidden="true" />
          <div className="[flex-shrink:0] items-center justify-center" style={{ position: "relative", width: "370px", height: "360px", display: "flex", transform: "translateY(-5.52525px)" }} data-site-import-responsive="51">
            <div className="items-center justify-center [opacity:1] transform-none will-change-transform" style={{ position: "absolute", inset: "0px", display: "flex" }}>
              <div style={{ position: "absolute", left: "50%", top: "50%", marginLeft: "-161px", marginTop: "-151px", pointerEvents: "none" }} aria-hidden="true">
                <div className="box-border [box-shadow:rgb(170,_121,_45)_5px_7px_0px,_rgba(173,_138,_62,_0.133)_10px_15px_24px] [place-items:center] [overflow:hidden] [transform:rotateY(-11.8291deg)_rotateZ(-13.9145deg)] will-change-transform" style={{ width: "62px", height: "62px", borderRadius: "50%", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", border: "3px solid rgb(229, 196, 111)", display: "grid", fontSize: "32.86px", color: "rgb(164, 117, 41)", fontWeight: "600", fontFamily: "serif", position: "relative" }}><div style={{ position: "absolute", inset: "4px", border: "1px solid rgba(255, 243, 185, 0.55)", borderRadius: "50%" }} />৳<div className="[opacity:0.2] will-change-transform" style={{ position: "absolute", inset: "0px", background: "linear-gradient(125deg, transparent 25%, rgba(255, 255, 255, 0.65) 46%, transparent 65%)" }} /></div>
              </div>
              <div style={{ position: "absolute", left: "50%", top: "50%", marginLeft: "116.5px", marginTop: "-103.5px", pointerEvents: "none" }} aria-hidden="true">
                <div className="box-border [box-shadow:rgb(170,_121,_45)_5px_7px_0px,_rgba(173,_138,_62,_0.133)_10px_15px_24px] [place-items:center] [overflow:hidden] [transform:rotateY(-11.9902deg)_rotateZ(-13.9951deg)] will-change-transform" style={{ width: "47px", height: "47px", borderRadius: "50%", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", border: "3px solid rgb(229, 196, 111)", display: "grid", fontSize: "24.91px", color: "rgb(164, 117, 41)", fontWeight: "600", fontFamily: "serif", position: "relative" }}><div style={{ position: "absolute", inset: "4px", border: "1px solid rgba(255, 243, 185, 0.55)", borderRadius: "50%" }} />৳<div className="[opacity:0.2] will-change-transform" style={{ position: "absolute", inset: "0px", background: "linear-gradient(125deg, transparent 25%, rgba(255, 255, 255, 0.65) 46%, transparent 65%)" }} /></div>
              </div>
              <div style={{ position: "absolute", left: "50%", top: "50%", marginLeft: "-175px", marginTop: "75px", pointerEvents: "none" }} aria-hidden="true">
                <div className="box-border [box-shadow:rgb(170,_121,_45)_5px_7px_0px,_rgba(173,_138,_62,_0.133)_10px_15px_24px] [place-items:center] [overflow:hidden] [transform:rotateY(-5.78788deg)_rotateZ(-10.8939deg)] will-change-transform" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", border: "3px solid rgb(229, 196, 111)", display: "grid", fontSize: "21.2px", color: "rgb(164, 117, 41)", fontWeight: "600", fontFamily: "serif", position: "relative" }}><div style={{ position: "absolute", inset: "4px", border: "1px solid rgba(255, 243, 185, 0.55)", borderRadius: "50%" }} />৳<div className="[opacity:0.2] will-change-transform" style={{ position: "absolute", inset: "0px", background: "linear-gradient(125deg, transparent 25%, rgba(255, 255, 255, 0.65) 46%, transparent 65%)" }} /></div>
              </div>
              <div style={{ position: "absolute", left: "50%", top: "50%", marginLeft: "98.5px", marginTop: "98.5px", pointerEvents: "none" }} aria-hidden="true">
                <div className="box-border [box-shadow:rgb(170,_121,_45)_5px_7px_0px,_rgba(173,_138,_62,_0.133)_10px_15px_24px] [place-items:center] [overflow:hidden] [transform:rotateY(5.58315deg)_rotateZ(-5.20843deg)] will-change-transform" style={{ width: "63px", height: "63px", borderRadius: "50%", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", border: "3px solid rgb(229, 196, 111)", display: "grid", fontSize: "33.39px", color: "rgb(164, 117, 41)", fontWeight: "600", fontFamily: "serif", position: "relative" }}><div style={{ position: "absolute", inset: "4px", border: "1px solid rgba(255, 243, 185, 0.55)", borderRadius: "50%" }} />৳<div className="[opacity:0.2] will-change-transform" style={{ position: "absolute", inset: "0px", background: "linear-gradient(125deg, transparent 25%, rgba(255, 255, 255, 0.65) 46%, transparent 65%)" }} /></div>
              </div>
              <div className="will-change-transform" style={{ position: "relative", transformStyle: "preserve-3d", transform: "rotateZ(1.43329deg)" } as CSSProperties}>
                <button className="[padding:0px] [box-shadow:rgb(165,_119,_45)_8px_10px_0px,_rgb(215,_182,_105)_13px_18px_0px,_rgba(105,_86,_43,_0.19)_20px_35px_38px] [-webkit-tap-highlight-color:transparent]" style={{ position: "relative", width: "280px", height: "204px", borderRadius: "30px", border: "2px solid rgb(213, 171, 81)", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", transformStyle: "preserve-3d", cursor: "pointer", transform: "rotateX(-10deg) rotateY(-18.1748deg) rotateZ(-9deg)" } as CSSProperties} type="button" aria-label="Open golden wallet" aria-pressed="false" tabIndex={0} data-site-import-responsive="70">
                  <div className="[top:0px] [box-shadow:rgba(21,_44,_37,_0.125)_0px_-3px_10px] box-border [transform:translateY(-25px)]" style={{ position: "absolute", left: "22px", width: "220px", height: "140px", background: "linear-gradient(135deg, rgb(20, 95, 67), rgb(0, 47, 36))", borderRadius: "15px", color: "rgb(235, 219, 157)", textAlign: "left", padding: "20px", fontSize: "14px", fontFamily: "Inter, sans-serif" }}>HISABBONDHU<br /><br />A brighter financial future.</div>
                  <div className="box-border [overflow:hidden]" style={{ position: "absolute", inset: "0px", borderRadius: "28px", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", padding: "13px" }}>
                    <div className="box-border items-end" style={{ height: "100%", border: "1px dashed rgba(146, 107, 44, 0.6)", borderRadius: "19px", display: "flex", padding: "18px", color: "rgb(123, 86, 30)", fontFamily: "sans-serif", fontSize: "11px", letterSpacing: "3px" }}>HISABBONDHU</div>
                    <div className="[opacity:0.35] [transform:rotate(-5.32373deg)] will-change-transform" style={{ position: "absolute", inset: "-35%", pointerEvents: "none", background: "linear-gradient(115deg, transparent 32%, rgba(255, 248, 220, 0.04) 40%, rgba(255, 248, 220, 0.3) 49%, rgba(255, 248, 220, 0.05) 57%, transparent 65%)" }} aria-hidden="true" />
                    <div className="[box-shadow:rgba(255,_244,_202,_0.65)_0px_2px_2px_inset,_rgba(139,_95,_31,_0.18)_0px_-2px_3px_inset]" style={{ position: "absolute", inset: "0px", borderRadius: "28px", pointerEvents: "none" }} aria-hidden="true" />
                  </div>
                  <div className="right-[-12px] [box-shadow:rgba(118,_84,_30,_0.2)_0px_5px_12px,_rgba(255,_241,_183,_0.533)_0px_1px_1px_inset] [place-items:center]" style={{ position: "absolute", top: "65px", width: "90px", height: "66px", transformOrigin: "right center", borderRadius: "16px 5px 5px 16px", background: "linear-gradient(135deg, rgb(255, 241, 183) 0%, rgb(220, 179, 86) 28%, rgb(175, 121, 41) 55%, rgb(241, 213, 130) 78%, rgb(188, 138, 53) 100%)", border: "1px solid rgb(190, 144, 60)", display: "grid", transform: "none" } as CSSProperties}>
                    <span className="[box-shadow:rgba(109,_72,_27,_0.4)_0px_2px_4px]" style={{ width: "20px", height: "20px", borderRadius: "50%", background: "linear-gradient(135deg, rgb(255, 243, 185), rgb(167, 118, 34))" }} />
                  </div>
                </button>
              </div>
            </div>
          </div>
          <span className="bottom-[14px]" style={{ position: "absolute", fontFamily: "sans-serif", fontSize: "11px", letterSpacing: "2px", color: "rgb(126, 137, 124)", pointerEvents: "none" }} data-site-import-responsive="80">MOVE TO EXPLORE · CLICK TO OPEN</span>
        </div>
      </div>
    </div>
  );
}

function ImportedDivDashboardSection() {
  return (
    <div className="framer-1i8btv8 items-start flex-none flex-col flex-nowrap gap-[28px] max-w-[1120px] [place-content:flex-start] [@media(max-width:809.98px)]:[order:1] [@media(min-width:810px)_and_(max-width:1199.98px)]:[order:1]" id="dashboard">
      <div className="framer-y86fg0 gap-[16px]">
        <div className="framer-1bizna6 items-start gap-[16px] [place-content:flex-start]">
          <div className="framer-12ade5k transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties}>LESS GUESSWORK. MORE CONTROL.</span>
            </p>
          </div>
          <div className="framer-101qrya transform-none" data-framer-component-type="RichTextContainer">
            <h2 className="framer-text" style={{ "--framer-font-family": "\"Hind Siliguri\"", "--framer-font-open-type-features": "'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on", "--framer-font-size": "36px", "--framer-font-style": "normal", "--framer-font-variation-axes": "normal", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.02em", "--framer-line-height": "1.3em", "--framer-text-alignment": "start", "--framer-text-color": "var(--token-yHQvDO95A)", "--framer-text-decoration": "none", "--framer-text-stroke-color": "initial", "--framer-text-stroke-width": "initial", "--framer-text-transform": "none" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-font-size": "36px" } as CSSProperties}>Your money, beautifully in focus.</span>
            </h2>
          </div>
        </div>
        <div className="framer-1ip6881 transform-none" data-framer-component-type="RichTextContainer">
          <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties} dir="auto">
            <span className="framer-text" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties}>LIVE WORKSPACE · LOCAL DEMO</span>
          </p>
        </div>
      </div>
      <div className="framer-oluc38-container flex-none" {...({ name: "Interactive finance workspace" } as any)}>
        <div className="box-border [overflow:hidden]" style={{ width: "100%", fontFamily: "\"Hind Siliguri\", Inter, sans-serif", color: "rgb(19, 44, 37)", background: "rgb(245, 248, 243)", border: "1px solid rgb(226, 233, 227)", borderRadius: "20px", fontSize: "14px", lineHeight: "1.5" }}>
          <header style={{ padding: "28px", background: "rgb(255, 255, 255)", borderBottom: "1px solid rgb(226, 233, 227)" } as CSSProperties} data-site-import-responsive="95">
            <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
              <div>
                <div style={{ fontSize: "12px", color: "rgb(0, 134, 95)", margin: "0px", lineHeight: "1.6", letterSpacing: "1.5px", fontWeight: "600" }}>HISABBONDHU / WORKSPACE</div>
                <h2 style={{ margin: "8px 0px 4px", fontSize: "29px", fontWeight: "600", letterSpacing: "-0.8px" }} data-site-import-responsive="99">Your financial space</h2>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>A little clarity. A lot more possibility.</p>
              </div>
              <span style={{ padding: "7px 12px", border: "1px solid rgb(214, 233, 217)", borderRadius: "30px", fontSize: "11px", color: "rgb(0, 134, 95)", background: "rgb(239, 247, 238)", fontWeight: "600" }}>DEMO MODE</span>
            </div>
            <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginTop: "24px" }}>
              <nav className="items-center [gap:6px] flex-wrap" style={{ display: "flex" }} aria-label="Finance dashboard">
                <button className="[line-height:1.3] [padding:9px_13px] [color:rgb(255,_255,_255)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(19, 44, 37)", borderRadius: "8px", background: "rgb(19, 44, 37)", cursor: "pointer" } as CSSProperties} aria-pressed="true">Overview</button>
                <button className="[line-height:1.3] [padding:9px_13px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-pressed="false">Transactions</button>
                <button className="[line-height:1.3] [padding:9px_13px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-pressed="false">Goals</button>
                <button className="[line-height:1.3] [padding:9px_13px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-pressed="false">Insights</button>
              </nav>
              <label className="[color:rgb(114,_128,_121)] [margin:0px] [line-height:1.6] [gap:8px] items-center" style={{ fontSize: "12px", display: "flex" }}>Month <input className="[line-height:inherit] [padding:8px] [color:rgb(19,_44,_37)] box-border [min-width:0px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "153px", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} aria-label="Selected month" type="month" defaultValue="2026-12" /></label>
            </div>
          </header>
          <div className="[gap:20px]" style={{ padding: "24px", display: "grid" }} data-site-import-responsive="110">
            <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
              <p className="max-w-[470px]" style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Explore realistic BDT sample data. Add expenses and watch your numbers change.</p>
              <div className="items-center [gap:8px] flex-wrap" style={{ display: "flex" }}>
                <button className="[line-height:1.3] [padding:8px_12px] [color:rgb(19,_44,_37)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "11px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties}>Reset demo</button>
                <button className="[line-height:1.3] [padding:8px_12px] [color:rgb(19,_44,_37)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "11px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties}>Start empty</button>
              </div>
            </div>
            <div className="[gap:14px]" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))" }} data-site-import-responsive="116">
              <section className="[padding:22px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Total Income</p>
                <p style={{ fontSize: "30px", fontWeight: "600", margin: "10px 0px 6px", color: "rgb(19, 44, 37)", letterSpacing: "-1px", fontVariantNumeric: "tabular-nums" } as CSSProperties} data-site-import-responsive="119">৳85,000</p>
                <p style={{ fontSize: "11px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Income received this month</p>
              </section>
              <section className="[padding:22px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Total Expenses</p>
                <p style={{ fontSize: "30px", fontWeight: "600", margin: "10px 0px 6px", color: "rgb(19, 44, 37)", letterSpacing: "-1px", fontVariantNumeric: "tabular-nums" } as CSSProperties} data-site-import-responsive="123">৳52,450</p>
                <p style={{ fontSize: "11px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>8 expenses this month</p>
              </section>
              <section className="[padding:22px] [min-width:0px]" style={{ background: "rgb(0, 134, 95)", border: "1px solid rgb(0, 134, 95)", borderRadius: "16px" }}>
                <p style={{ fontSize: "12px", color: "rgb(211, 235, 220)", margin: "0px", lineHeight: "1.6" }}>Remaining Balance</p>
                <p style={{ fontSize: "30px", fontWeight: "600", margin: "10px 0px 6px", color: "rgb(255, 255, 255)", letterSpacing: "-1px", fontVariantNumeric: "tabular-nums" } as CSSProperties} data-site-import-responsive="127">৳32,550</p>
                <p style={{ fontSize: "11px", color: "rgb(211, 235, 220)", margin: "0px", lineHeight: "1.6" }}>Income minus expenses</p>
              </section>
            </div>
            <div className="[gap:20px]" style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr" }} data-site-import-responsive="129">
              <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                  <div>
                    <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>Money in. Money out.</h3>
                    <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>July–December 2026 · illustrative history + live December</p>
                  </div>
                  <div style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>● Income <span className="ml-[10px]" style={{ color: "rgb(177, 203, 185)" }}>● Expenses</span></div>
                </div>
                <div className="items-end" style={{ display: "flex", height: "185px", gap: "22px", marginTop: "22px", borderBottom: "1px solid rgb(226, 233, 227)", padding: "0px 8px" } as CSSProperties} role="img" aria-label="Income and expenses by month: Jul income ৳70,000, expenses ৳48,000; Aug income ৳78,000, expenses ৳52,000; Sep income ৳75,000, expenses ৳49,500; Oct income ৳82,000, expenses ৳57,000; Nov income ৳80,000, expenses ৳54,800; Dec income ৳85,000, expenses ৳52,450" data-site-import-responsive="137">
                  <div className="[flex:1_1_0%] [gap:4px] items-end" style={{ height: "100%", display: "flex" }} title="Jul: income ৳70,000 / expenses ৳48,000">
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(0, 134, 95)", borderRadius: "4px 4px 0px 0px", height: "78.2353%" }} />
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(202, 221, 206)", borderRadius: "4px 4px 0px 0px", height: "53.6471%" }} />
                  </div>
                  <div className="[flex:1_1_0%] [gap:4px] items-end" style={{ height: "100%", display: "flex" }} title="Aug: income ৳78,000 / expenses ৳52,000">
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(0, 134, 95)", borderRadius: "4px 4px 0px 0px", height: "87.1765%" }} />
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(202, 221, 206)", borderRadius: "4px 4px 0px 0px", height: "58.1176%" }} />
                  </div>
                  <div className="[flex:1_1_0%] [gap:4px] items-end" style={{ height: "100%", display: "flex" }} title="Sep: income ৳75,000 / expenses ৳49,500">
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(0, 134, 95)", borderRadius: "4px 4px 0px 0px", height: "83.8235%" }} />
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(202, 221, 206)", borderRadius: "4px 4px 0px 0px", height: "55.3235%" }} />
                  </div>
                  <div className="[flex:1_1_0%] [gap:4px] items-end" style={{ height: "100%", display: "flex" }} title="Oct: income ৳82,000 / expenses ৳57,000">
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(0, 134, 95)", borderRadius: "4px 4px 0px 0px", height: "91.6471%" }} />
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(202, 221, 206)", borderRadius: "4px 4px 0px 0px", height: "63.7059%" }} />
                  </div>
                  <div className="[flex:1_1_0%] [gap:4px] items-end" style={{ height: "100%", display: "flex" }} title="Nov: income ৳80,000 / expenses ৳54,800">
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(0, 134, 95)", borderRadius: "4px 4px 0px 0px", height: "89.4118%" }} />
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(202, 221, 206)", borderRadius: "4px 4px 0px 0px", height: "61.2471%" }} />
                  </div>
                  <div className="[flex:1_1_0%] [gap:4px] items-end" style={{ height: "100%", display: "flex" }} title="Dec: income ৳85,000 / expenses ৳52,450">
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(0, 134, 95)", borderRadius: "4px 4px 0px 0px", height: "95%" }} />
                    <div className="[flex:1_1_0%] min-h-[3px]" style={{ background: "rgb(202, 221, 206)", borderRadius: "4px 4px 0px 0px", height: "58.6206%" }} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: "22px", padding: "10px 8px 0px" }} data-site-import-responsive="156">
                  <span className="[flex:1_1_0%] [margin:0px]" style={{ textAlign: "center", fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Jul</span>
                  <span className="[flex:1_1_0%] [margin:0px]" style={{ textAlign: "center", fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Aug</span>
                  <span className="[flex:1_1_0%] [margin:0px]" style={{ textAlign: "center", fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Sep</span>
                  <span className="[flex:1_1_0%] [margin:0px]" style={{ textAlign: "center", fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Oct</span>
                  <span className="[flex:1_1_0%] [margin:0px]" style={{ textAlign: "center", fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Nov</span>
                  <span className="[flex:1_1_0%] [margin:0px]" style={{ textAlign: "center", fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Dec</span>
                </div>
              </section>
              <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>A budget that has your back.</h3>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Monthly expense limit · selected month</p>
                <label className="[color:rgb(114,_128,_121)] [margin:20px_0px_0px] [line-height:1.6]" style={{ fontSize: "12px", display: "block" }}>Budget (৳)<input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] mt-[6px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "24px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} type="number" min="1" max="100000000" aria-label="Monthly budget" defaultValue="60000" /></label>
                <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", margin: "20px 0px 10px", fontSize: "12px" }}>
                  <span>৳52,450 spent</span>
                  <strong>87%</strong>
                </div>
                <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={87} aria-label="Progress">
                  <div style={{ height: "100%", background: "rgb(197, 155, 69)", borderRadius: "8px", width: "87.4167%" }} />
                </div>
                <p style={{ fontSize: "12px", lineHeight: "1.7", padding: "12px", borderRadius: "8px", background: "rgb(252, 245, 229)", color: "rgb(139, 100, 31)", margin: "16px 0px 0px" }}>Approaching your limit. ৳7,550 left this month.</p>
              </section>
            </div>
            <div className="[gap:20px]" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }} data-site-import-responsive="174">
              <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>Where it goes</h3>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Your spending by category</p>
                <div className="[gap:17px]" style={{ display: "grid", marginTop: "20px" }}>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Living &amp; rent</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳22,000</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={42} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(197, 155, 69)", borderRadius: "8px", width: "41.9447%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Food &amp; groceries</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳12,450</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={24} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(0, 134, 95)", borderRadius: "8px", width: "23.7369%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Transport</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳6,000</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={11} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(157, 184, 163)", borderRadius: "8px", width: "11.4395%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Shopping</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳4,800</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={9} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(115, 143, 173)", borderRadius: "8px", width: "9.15157%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Health</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳3,200</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={6} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(190, 155, 135)", borderRadius: "8px", width: "6.10105%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Entertainment</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳2,500</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={5} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(155, 145, 173)", borderRadius: "8px", width: "4.76644%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex", marginBottom: "8px", fontSize: "12px" }}>
                      <span>Utilities</span>
                      <strong style={{ fontVariantNumeric: "tabular-nums" } as CSSProperties}>৳1,500</strong>
                    </div>
                    <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={3} aria-label="Progress">
                      <div style={{ height: "100%", background: "rgb(122, 168, 162)", borderRadius: "8px", width: "2.85987%" }} />
                    </div>
                  </div>
                </div>
              </section>
              <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>Never miss a little detail.</h3>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Bill reminders · manual tracking, not automatic payments</p>
                <div className="[gap:0px]" style={{ display: "grid", marginTop: "12px" }}>
                  <div style={{ padding: "17px 0px", borderBottom: "1px solid rgb(226, 233, 227)" } as CSSProperties}>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                      <div>
                        <strong style={{ fontSize: "13px" }}>DESCO electricity</strong>
                        <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Due 5 Dec · ৳2,400</p>
                      </div>
                      <button className="[line-height:1.3] [padding:8px_10px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "11px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties}>Mark paid</button>
                    </div>
                  </div>
                  <div style={{ padding: "17px 0px", borderBottom: "1px solid rgb(226, 233, 227)" } as CSSProperties}>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                      <div>
                        <strong style={{ fontSize: "13px" }}>Broadband internet</strong>
                        <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Due 7 Dec · ৳1,200</p>
                      </div>
                      <button className="[line-height:1.3] [padding:8px_10px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "11px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties}>Mark paid</button>
                    </div>
                  </div>
                  <div style={{ padding: "17px 0px", borderBottom: "1px solid rgb(226, 233, 227)" } as CSSProperties}>
                    <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                      <div>
                        <strong style={{ fontSize: "13px" }}>Credit card payment</strong>
                        <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Due 10 Dec · ৳4,500</p>
                      </div>
                      <button className="[line-height:1.3] [padding:8px_10px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "11px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties}>Mark paid</button>
                    </div>
                  </div>
                </div>
                <form className="[gap:8px] mt-[16px]" style={{ display: "grid" }}>
                  <details>
                    <summary className="[color:rgb(0,_134,_95)]" style={{ cursor: "pointer", fontSize: "12px", fontWeight: "600" }}>Add a bill reminder</summary>
                    <div className="[gap:8px]" style={{ display: "grid", marginTop: "12px" }}>
                      <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required name="billName" aria-label="Bill name" placeholder="Bill name" />
                      <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required name="billAmount" type="number" min=".01" step=".01" aria-label="Bill amount" placeholder="Amount (৳)" />
                      <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required name="billDate" type="date" aria-label="Bill due date" defaultValue="2026-12-08" />
                      <button className="[line-height:1.3] [padding:10px_16px] [color:rgb(255,_255,_255)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(0, 134, 95)", borderRadius: "8px", background: "rgb(0, 134, 95)", cursor: "pointer" } as CSSProperties} type="submit">Add reminder</button>
                    </div>
                  </details>
                </form>
              </section>
            </div>
            <div className="[gap:20px] items-start" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.5fr" }} data-site-import-responsive="246">
              <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>A little entry. A clearer picture.</h3>
                <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Log it now. Thank yourself later.</p>
                <div className="items-center [gap:8px] flex-wrap" style={{ display: "flex", margin: "18px 0px 16px" }}>
                  <button className="[line-height:1.3] [padding:10px_16px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(234, 245, 237)", cursor: "pointer" } as CSSProperties} aria-pressed="true">Add Expense</button>
                  <button className="[line-height:1.3] [padding:10px_16px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-pressed="false">Add Income</button>
                </div>
                <form className="[gap:14px]" style={{ display: "grid" }}>
                  <label className="[color:rgb(114,_128,_121)] [margin:0px] [line-height:1.6]" style={{ fontSize: "12px" }}>Amount (৳)<input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] mt-[6px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "24px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required type="number" min=".01" max="100000000" step=".01" placeholder="0.00" defaultValue="" /></label>
                  <label className="[color:rgb(114,_128,_121)] [margin:0px] [line-height:1.6]" style={{ fontSize: "12px" }}>Date<input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] mt-[6px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required type="date" defaultValue="2026-12-02" /></label>
                  <label className="[color:rgb(114,_128,_121)] [margin:0px] [line-height:1.6]" style={{ fontSize: "12px" }} id="bb-customSelect-VBpNk-label">Category<div><span role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-VBpNk-panel" aria-activedescendant="bb-customSelect-VBpNk-selectedOption" aria-labelledby="bb-customSelect-VBpNk-label" tabIndex={0}><span>Food &amp; groceries</span></span><select className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] mt-[6px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} tabIndex={-1} defaultValue={"Food & groceries"}><option>Food &amp; groceries</option><option>Living &amp; rent</option><option>Transport</option><option>Shopping</option><option>Health</option><option>Entertainment</option><option>Utilities</option><option>Other</option></select><div id="bb-customSelect-VBpNk-panel" role="listbox"><div role="option" id="bb-customSelect-VBpNk-selectedOption">Food &amp; groceries</div><div role="option">Living &amp; rent</div><div role="option">Transport</div><div role="option">Shopping</div><div role="option">Health</div><div role="option">Entertainment</div><div role="option">Utilities</div><div role="option">Other</div></div></div></label>
                  <div className="items-center [gap:6px] flex-wrap" style={{ display: "flex" }} aria-label="Quick expense categories">
                    <button className="[line-height:1.3] [padding:7px_9px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(234, 245, 237)", cursor: "pointer" } as CSSProperties} type="button" aria-pressed="true">Food</button>
                    <button className="[line-height:1.3] [padding:7px_9px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} type="button" aria-pressed="false">Living</button>
                    <button className="[line-height:1.3] [padding:7px_9px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} type="button" aria-pressed="false">Transport</button>
                    <button className="[line-height:1.3] [padding:7px_9px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} type="button" aria-pressed="false">Shopping</button>
                  </div>
                  <label className="[color:rgb(114,_128,_121)] [margin:0px] [line-height:1.6]" style={{ fontSize: "12px" }}>Note <span style={{ fontSize: "10px" }}>(optional)</span><input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] mt-[6px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} maxLength={160} placeholder="What was it for?" defaultValue="" /></label>
                  <button className="[line-height:1.3] [padding:13px] [color:rgb(255,_255,_255)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(0, 134, 95)", borderRadius: "8px", background: "rgb(0, 134, 95)", cursor: "pointer" } as CSSProperties} type="submit">Save Expense</button>
                </form>
              </section>
              <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
                <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                  <div>
                    <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>Your money story</h3>
                    <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>10 transactions · selected month</p>
                  </div>
                  <button className="[line-height:1.3] [padding:8px] [color:rgb(19,_44,_37)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "11px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties}>Export CSV</button>
                </div>
                <div className="[gap:8px]" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", marginTop: "18px" }} data-site-import-responsive="276">
                  <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} aria-label="Search transactions" type="search" placeholder="Search transactions…" defaultValue="" />
                  <div>
                    <span role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-652mz-panel" aria-activedescendant="bb-customSelect-652mz-selectedOption" tabIndex={0}>
                      <span>All categories</span>
                    </span>
                    <select className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} aria-label="Filter by category" tabIndex={-1} defaultValue="All">
                      <option value="All">All categories</option>
                      <option>Food &amp; groceries</option>
                      <option>Living &amp; rent</option>
                      <option>Transport</option>
                      <option>Shopping</option>
                      <option>Health</option>
                      <option>Entertainment</option>
                      <option>Utilities</option>
                      <option>Other</option>
                      <option>Salary</option>
                      <option>Freelance</option>
                    </select>
                    <div id="bb-customSelect-652mz-panel" role="listbox">
                      <div role="option" id="bb-customSelect-652mz-selectedOption">All categories</div>
                      <div role="option">Food &amp; groceries</div>
                      <div role="option">Living &amp; rent</div>
                      <div role="option">Transport</div>
                      <div role="option">Shopping</div>
                      <div role="option">Health</div>
                      <div role="option">Entertainment</div>
                      <div role="option">Utilities</div>
                      <div role="option">Other</div>
                      <div role="option">Salary</div>
                      <div role="option">Freelance</div>
                    </div>
                  </div>
                </div>
                <div className="items-center [gap:6px] flex-wrap" style={{ display: "flex", margin: "12px 0px" }}>
                  <button className="[line-height:1.3] [padding:6px_10px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(234, 245, 237)", cursor: "pointer" } as CSSProperties} aria-pressed="true">All transactions</button>
                  <button className="[line-height:1.3] [padding:6px_10px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-pressed="false">Expenses</button>
                  <button className="[line-height:1.3] [padding:6px_10px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-pressed="false">Income</button>
                </div>
                <div className="max-h-[510px] [overflow-y:auto]">
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Medicine &amp; checkup</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Health · 2 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳3,200</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label={"Delete Medicine & checkup"} title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Winter essentials · Aarong</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Shopping · 2 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳4,800</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete Winter essentials · Aarong" title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Monthly commute · CNG &amp; Pathao</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Transport · 2 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳6,000</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label={"Delete Monthly commute · CNG & Pathao"} title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Shwapno · weekly groceries</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Food &amp; groceries · 2 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳5,450</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete Shwapno · weekly groceries" title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Design project payment · bKash</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Freelance · 2 Dec</p>
                    </div>
                    <strong className="[color:rgb(0,_134,_95)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>+৳20,000</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete Design project payment · bKash" title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Mobile &amp; internet recharge</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Utilities · 2 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳1,500</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label={"Delete Mobile & internet recharge"} title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Family weekend</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Entertainment · 1 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳2,500</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete Family weekend" title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Family groceries · local bazar</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Food &amp; groceries · 1 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳7,000</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete Family groceries · local bazar" title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>Dhanmondi apartment rent</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Living &amp; rent · 1 Dec</p>
                    </div>
                    <strong className="[color:rgb(19,_44,_37)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>−৳22,000</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete Dhanmondi apartment rent" title="Delete transaction">Delete</button>
                  </div>
                  <div className="[gap:12px] items-center" style={{ padding: "15px 0px", borderTop: "1px solid rgb(226, 233, 227)", display: "flex" } as CSSProperties}>
                    <div className="[min-width:0px] [flex:1_1_0%]">
                      <p className="wrap-anywhere" style={{ fontSize: "12px", fontWeight: "600", margin: "0px 0px 3px" }}>December salary · BRAC Bank</p>
                      <p style={{ fontSize: "10px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Salary · 1 Dec</p>
                    </div>
                    <strong className="[color:rgb(0,_134,_95)]" style={{ fontSize: "13px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as CSSProperties}>+৳65,000</strong>
                    <button className="[line-height:1.3] [padding:5px_7px] [color:rgb(114,_128,_121)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "10px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} aria-label="Delete December salary · BRAC Bank" title="Delete transaction">Delete</button>
                  </div>
                </div>
              </section>
            </div>
            <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(255, 255, 255)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
              <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                <div>
                  <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "0px 0px 4px", lineHeight: "1.4" }}>Make room for your next big thing.</h3>
                  <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Savings goals · contributions are earmarked amounts, not additional expenses.</p>
                </div>
                <span className="[margin:0px]" style={{ fontSize: "12px", color: "rgb(0, 134, 95)", lineHeight: "1.6" }}>0 goals achieved</span>
              </div>
              <div className="[gap:16px]" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", marginTop: "20px" }} data-site-import-responsive="351">
                <div style={{ padding: "20px", border: "1px solid rgb(226, 233, 227)", borderRadius: "12px", background: "rgb(252, 253, 251)" }}>
                  <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                    <strong className="wrap-anywhere" style={{ fontSize: "14px" }}>Emergency fund</strong>
                    <span className="[margin:0px]" style={{ fontSize: "12px", color: "rgb(0, 134, 95)", lineHeight: "1.6" }}>70%</span>
                  </div>
                  <p style={{ fontSize: "23px", fontWeight: "600", margin: "12px 0px" }}>৳42,000 <span style={{ fontSize: "11px", fontWeight: "400", color: "rgb(114, 128, 121)" }}>of ৳60,000</span></p>
                  <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={70} aria-label="Progress">
                    <div style={{ height: "100%", background: "rgb(0, 134, 95)", borderRadius: "8px", width: "70%" }} />
                  </div>
                  <form className="[gap:8px] mt-[16px]" style={{ display: "flex" }}>
                    <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] [flex:1_1_0%]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required type="number" min=".01" step=".01" max="100000000" aria-label="Contribution to Emergency fund" placeholder="Add savings (৳)" defaultValue="" />
                    <button className="[line-height:1.3] [padding:10px_16px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} type="submit">Add</button>
                  </form>
                </div>
                <div style={{ padding: "20px", border: "1px solid rgb(226, 233, 227)", borderRadius: "12px", background: "rgb(252, 253, 251)" }}>
                  <div className="items-center [gap:12px] flex-wrap justify-between" style={{ display: "flex" }}>
                    <strong className="wrap-anywhere" style={{ fontSize: "14px" }}>Cox’s Bazar getaway</strong>
                    <span className="[margin:0px]" style={{ fontSize: "12px", color: "rgb(0, 134, 95)", lineHeight: "1.6" }}>50%</span>
                  </div>
                  <p style={{ fontSize: "23px", fontWeight: "600", margin: "12px 0px" }}>৳12,500 <span style={{ fontSize: "11px", fontWeight: "400", color: "rgb(114, 128, 121)" }}>of ৳25,000</span></p>
                  <div className="[overflow:hidden]" style={{ height: "7px", background: "rgb(237, 242, 237)", borderRadius: "8px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} aria-label="Progress">
                    <div style={{ height: "100%", background: "rgb(197, 155, 69)", borderRadius: "8px", width: "50%" }} />
                  </div>
                  <form className="[gap:8px] mt-[16px]" style={{ display: "flex" }}>
                    <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] [flex:1_1_0%]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required type="number" min=".01" step=".01" max="100000000" aria-label="Contribution to Cox’s Bazar getaway" placeholder="Add savings (৳)" defaultValue="" />
                    <button className="[line-height:1.3] [padding:10px_16px] [color:rgb(0,_134,_95)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(255, 255, 255)", cursor: "pointer" } as CSSProperties} type="submit">Add</button>
                  </form>
                </div>
              </div>
              <form className="flex-wrap [gap:10px] mt-[20px]" style={{ display: "flex" }}>
                <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] [flex:2_1_200px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required maxLength={60} placeholder="A new goal, a new possibility" aria-label="Goal name" defaultValue="" />
                <input className="[line-height:inherit] [padding:11px_12px] [color:rgb(19,_44,_37)] box-border [min-width:0px] [flex:1_1_120px]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "inherit", fontStretch: "inherit", fontSize: "14px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", width: "100%", border: "1px solid rgb(226, 233, 227)", borderRadius: "8px", background: "rgb(252, 253, 251)" } as CSSProperties} required type="number" min="1" max="100000000" placeholder="Target (৳)" aria-label="Goal target amount" defaultValue="" />
                <button className="[line-height:1.3] [padding:10px_16px] [color:rgb(255,_255,_255)]" style={{ fontStyle: "inherit", fontVariant: "inherit", fontWeight: "600", fontStretch: "inherit", fontSize: "13px", fontFamily: "inherit", fontOpticalSizing: "inherit", fontSizeAdjust: "inherit", fontKerning: "inherit", fontFeatureSettings: "inherit", fontVariationSettings: "inherit", fontLanguageOverride: "inherit", border: "1px solid rgb(0, 134, 95)", borderRadius: "8px", background: "rgb(0, 134, 95)", cursor: "pointer" } as CSSProperties} type="submit">Create goal</button>
              </form>
            </section>
            <section className="[padding:24px] [min-width:0px]" style={{ background: "rgb(234, 245, 237)", border: "1px solid rgb(226, 233, 227)", borderRadius: "16px" }}>
              <p style={{ fontSize: "12px", color: "rgb(0, 134, 95)", margin: "0px", lineHeight: "1.6", letterSpacing: "1.5px", fontWeight: "600" }}>YOUR MONEY, A LITTLE WISER</p>
              <h3 style={{ fontSize: "19px", fontWeight: "600", margin: "8px 0px 4px", lineHeight: "1.4" }}>Small changes. Meaningful savings.</h3>
              <p style={{ fontSize: "12px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Personalized, rule-based demo insights · not financial advice</p>
              <div className="[gap:16px]" style={{ display: "grid", marginTop: "20px" }}>
                <div style={{ borderTop: "1px solid rgb(213, 231, 217)", paddingTop: "16px" } as CSSProperties}>
                  <p style={{ fontSize: "14px", fontWeight: "600", margin: "0px 0px 6px", color: "rgb(19, 44, 37)" }}>01 · Your biggest spending area</p>
                  <p style={{ fontSize: "13px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>Living &amp; rent makes up 42% of expenses. Try reducing it by 10% to free up ৳2,200.</p>
                </div>
                <div style={{ borderTop: "1px solid rgb(213, 231, 217)", paddingTop: "16px" } as CSSProperties}>
                  <p style={{ fontSize: "14px", fontWeight: "600", margin: "0px 0px 6px", color: "rgb(19, 44, 37)" }}>02 · Give your balance a purpose</p>
                  <p style={{ fontSize: "13px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>You have ৳32,550 left this month. Earmark ৳6,510 for your emergency fund.</p>
                </div>
                <div style={{ borderTop: "1px solid rgb(213, 231, 217)", paddingTop: "16px" } as CSSProperties}>
                  <p style={{ fontSize: "14px", fontWeight: "600", margin: "0px 0px 6px", color: "rgb(19, 44, 37)" }}>03 · Your budget needs a little attention</p>
                  <p style={{ fontSize: "13px", color: "rgb(114, 128, 121)", margin: "0px", lineHeight: "1.6" }}>You’ve used 87% of your budget. You have ৳7,550 left to spend.</p>
                </div>
              </div>
            </section>
            <footer className="items-center [gap:12px] flex-wrap justify-between [padding:4px_0px]" style={{ display: "flex" }}>
              <span className="[margin:0px]" style={{ fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>আয় বুঝে ব্যয় করো · A friend for every taka.</span>
              <span className="[margin:0px]" style={{ fontSize: "10px", color: "rgb(114, 128, 121)", lineHeight: "1.6" }}>Saved on this browser only · Export regularly</span>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivFeaturesSection() {
  return (
    <div className="framer-130aeh9 items-start flex-none flex-col flex-nowrap gap-[32px] max-w-[1120px] [place-content:flex-start] [@media(max-width:809.98px)]:[order:2] [@media(min-width:810px)_and_(max-width:1199.98px)]:[order:2]" id="features">
      <div className="framer-l5xuxi transform-none" data-framer-component-type="RichTextContainer">
        <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-alignment": "center", "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties} dir="auto">
          <span className="framer-text" style={{ "--framer-text-color": "var(--token-wIeNFeJWZ)" } as CSSProperties}>SMALL HABITS. BIG POSSIBILITIES.</span>
        </p>
      </div>
      <div className="framer-w6ttu9 transform-none" data-framer-component-type="RichTextContainer">
        <h2 className="framer-text" style={{ "--framer-font-family": "\"Hind Siliguri\"", "--framer-font-open-type-features": "'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on", "--framer-font-size": "36px", "--framer-font-style": "normal", "--framer-font-variation-axes": "normal", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.02em", "--framer-line-height": "1.3em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-yHQvDO95A)", "--framer-text-decoration": "none", "--framer-text-stroke-color": "initial", "--framer-text-stroke-width": "initial", "--framer-text-transform": "none" } as CSSProperties} dir="auto">
          <span className="framer-text" style={{ "--framer-font-size": "36px" } as CSSProperties}>Everything you need to move forward.</span>
        </h2>
      </div>
      <div className="framer-rak6qt gap-[18px] grid-cols-[repeat(3,minmax(50px,1fr))] [grid-auto-rows:minmax(0px,1fr)] [grid-template-rows:repeat(1,minmax(0px,1fr))] [@media(max-width:809.98px)]:items-start">
        <div className="framer-nmffvo items-start flex-none flex-col flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true">
          <div className="framer-fpeery transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties}>01</span>
            </p>
          </div>
          <div className="framer-1h01k2q transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">Know your cash flow</p>
          </div>
          <div className="framer-ssp63j transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" dir="auto">Monthly income and custom expense categories. Every taka, accounted for.</p>
          </div>
        </div>
        <div className="framer-38m5fm items-start flex-none flex-col flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true">
          <div className="framer-w6qffb transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties}>02</span>
            </p>
          </div>
          <div className="framer-znu43l transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">Make room for your goals</p>
          </div>
          <div className="framer-hwm6h6 transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" dir="auto">Set monthly budgets and savings goals. Turn your next big thing into a plan.</p>
          </div>
        </div>
        <div className="framer-pobl10 items-start flex-none flex-col flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true">
          <div className="framer-bhv5no transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties}>03</span>
            </p>
          </div>
          <div className="framer-8tg365 transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">Stay one step ahead</p>
          </div>
          <div className="framer-18jzl7k transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" dir="auto">Bill reminders and AI spending insights, so life has fewer financial surprises.</p>
          </div>
        </div>
        <div className="framer-1i22mw8 items-start flex-none flex-col flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true">
          <div className="framer-1mbcaln transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties}>04</span>
            </p>
          </div>
          <div className="framer-87q0d3 transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">See the bigger picture</p>
          </div>
          <div className="framer-1xkwwac transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" dir="auto">Animated financial charts and a clear remaining balance. Clarity at a glance.</p>
          </div>
        </div>
        <div className="framer-1mngtz items-start flex-none flex-col flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true">
          <div className="framer-1euydf transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties}>05</span>
            </p>
          </div>
          <div className="framer-1l9a4px transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">Every transaction, together</p>
          </div>
          <div className="framer-3h9syl transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" dir="auto">A simple transaction history that keeps your daily money story in one place.</p>
          </div>
        </div>
        <div className="framer-1e01wme items-start flex-none flex-col flex-nowrap gap-[16px] [place-content:flex-start] [will-change:var(--framer-will-change-effect-override,transform)]" data-border="true">
          <div className="framer-1gmjlt8 transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-mod7ct" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties} dir="auto">
              <span className="framer-text" style={{ "--framer-text-color": "var(--token-eiDtrVdxt)" } as CSSProperties}>06</span>
            </p>
          </div>
          <div className="framer-2w0ka9 transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-y6ejpa" dir="auto">Start with a little curiosity</p>
          </div>
          <div className="framer-c7dfrc transform-none" data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1m99ice" dir="auto">Explore the demo before you commit. Your money journey, at your own pace.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
