import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { o as AnimatePresence } from "../_libs/framer-motion.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { A as ArrowRight, S as Crown, T as ChartLine, m as Lock, n as Users, o as Rocket, w as Check, y as HandCoins } from "../_libs/lucide-react.mjs";
import { a as RevealItem, i as Reveal, n as Footer, o as useSmoothScroll, r as Nav, t as Counter } from "./Counter-DzaFVuUF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/programme-DdJogp54.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var platform_property_default = "/assets/platform-property-agxQppeS.jpg";
var benefits = [
	{
		Icon: Crown,
		title: "Founding status, forever",
		body: "A permanent founding badge and recognition as one of the first 20 agents to build with us."
	},
	{
		Icon: Lock,
		title: "Locked lifetime rate",
		body: "Your founding price never rises. Everyone after you pays the standard rate."
	},
	{
		Icon: Rocket,
		title: "Priority placement",
		body: "First access to intelligent matching and top-of-market exposure in your region."
	},
	{
		Icon: HandCoins,
		title: "Shape the roadmap",
		body: "Direct line to the founders — the features you need, prioritised because you asked."
	},
	{
		Icon: Users,
		title: "Regional exclusivity",
		body: "A limited number of founding seats per region protects your competitive edge."
	},
	{
		Icon: ChartLine,
		title: "Full exposure analytics",
		body: "Real-time data on who's viewing, saving and enquiring on every listing."
	}
];
var steps = [
	{
		n: "01",
		title: "Apply",
		body: "Tell us about your agency and the region you cover. It takes two minutes."
	},
	{
		n: "02",
		title: "Conversation",
		body: "We speak with every applicant. Founding partnerships are built on fit, not forms."
	},
	{
		n: "03",
		title: "Onboard",
		body: "Get set up with the platform, your founding rate and priority placement before launch."
	}
];
function ProgrammePage() {
	useSmoothScroll();
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		agency: "",
		email: "",
		region: ""
	});
	const onSubmit = (e) => {
		e.preventDefault();
		if (!form.name || !form.email) return;
		setSubmitted(true);
	};
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative flex min-h-[92vh] items-center overflow-hidden pt-[4.5rem] md:pt-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 img-zoom",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: platform_property_default,
						alt: "Luxury British property at twilight",
						width: 1200,
						height: 1408,
						className: "h-full w-full object-cover opacity-30"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-emerald-deep/40" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-90 relative z-10 w-full py-16 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 30
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: 1,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "The Founding Agent Programme"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.02em] text-cream text-balance",
								children: ["Be one of the first ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-gold",
									children: "20 agents."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-7 max-w-xl text-lg leading-relaxed text-cream/70",
								children: "We're partnering with a select group of agents to launch the platform. Founding members set the standard — and keep the advantages for life."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#apply",
								className: "btn-gold group mt-8 sm:mt-10",
								children: ["Apply now", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 17,
									className: "transition-transform group-hover:translate-x-1"
								})]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-y border-border bg-emerald-deep py-10 md:py-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-90 grid grid-cols-2 gap-8 text-center md:grid-cols-4",
					children: [
						{
							v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, { to: 20 }),
							l: "Founding seats"
						},
						{
							v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, { to: 4 }),
							l: "Launch regions"
						},
						{
							v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "∞" }),
							l: "Locked rate"
						},
						{
							v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, { to: 2026 }),
							l: "Go live"
						}
					].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-4xl font-medium text-gold",
						children: s.v
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-[0.7rem] uppercase tracking-wide text-cream/45",
						children: s.l
					})] }, i))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section-pad",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "Why found with us"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance",
							children: ["Advantages that ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: "compound."
							})]
						}) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6",
						children: benefits.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-premium group h-full p-7 md:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-12 w-12 place-items-center rounded-xl border border-gold/30 text-gold transition-colors group-hover:bg-gold group-hover:text-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.Icon, {
										size: 22,
										strokeWidth: 1.6
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-6 text-lg font-bold text-cream",
									children: b.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-cream/55",
									children: b.body
								})
							]
						}) }, b.title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-border bg-emerald-deep section-pad",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "How it works"
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance",
							children: "Three steps to founding."
						}) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "mt-10 grid gap-6 md:grid-cols-3 lg:mt-12",
						children: steps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-6xl font-normal text-gold/25",
									children: s.n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-xl font-bold text-cream",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-cream/55",
									children: s.body
								})
							]
						}) }, s.n))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "apply",
				className: "section-pad",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "container-90",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-2xl rounded-3xl border border-border bg-card/60 p-7 sm:p-10 md:p-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "Apply"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-5 font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal leading-tight text-cream text-balance",
								children: "Request your founding seat."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
								mode: "wait",
								children: submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									initial: {
										opacity: 0,
										y: 12
									},
									animate: {
										opacity: 1,
										y: 0
									},
									className: "mt-8 flex items-center gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-ink",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 18 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-cream",
										children: "Application received."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-cream/60",
										children: [
											"Thank you, ",
											form.name || "there",
											". We'll be in touch within two working days."
										]
									})] })]
								}, "done") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
									onSubmit,
									exit: { opacity: 0 },
									className: "mt-8 grid gap-5 sm:grid-cols-2",
									children: [[
										{
											k: "name",
											label: "Full name",
											type: "text",
											req: true
										},
										{
											k: "agency",
											label: "Agency",
											type: "text",
											req: false
										},
										{
											k: "email",
											label: "Email",
											type: "email",
											req: true
										},
										{
											k: "region",
											label: "Region covered",
											type: "text",
											req: false
										}
									].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex flex-col gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-cream/60",
											children: [f.label, f.req && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-gold",
												children: " *"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: f.type,
											required: f.req,
											value: form[f.k],
											onChange: set(f.k),
											className: "rounded-xl border border-border bg-emerald-deep/60 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
										})]
									}, f.k)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										className: "btn-gold group mt-2 sm:col-span-2",
										children: ["Submit application", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
									})]
								}, "form")
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { ProgrammePage as component };
