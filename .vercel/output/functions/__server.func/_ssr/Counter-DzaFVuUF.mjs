import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useReducedMotion, o as AnimatePresence, t as useInView } from "../_libs/framer-motion.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { _ as Instagram, b as Facebook, h as Linkedin, l as Menu, p as Mail, s as Phone, t as X } from "../_libs/lucide-react.mjs";
import { t as Lenis } from "../_libs/lenis.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Counter-DzaFVuUF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Logo({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: "group flex items-center gap-3",
		"aria-label": "The Latest Homes home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/40 bg-emerald-deep/60 transition-colors group-hover:border-gold",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				width: "20",
				height: "20",
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M4 11.2 12 4l8 7.2",
					stroke: "var(--color-gold)",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9",
					stroke: "var(--color-cream)",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})]
			})
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex flex-col leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-[0.95rem] font-medium tracking-[0.28em] text-cream",
				children: "THE LATEST HOMES"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 text-[0.55rem] font-semibold tracking-[0.42em] text-gold/80",
				children: "PROPERTY BUREAU"
			})]
		})]
	});
}
var links = [
	{
		label: "Platform",
		to: "/",
		hash: "platform"
	},
	{
		label: "For Agents",
		to: "/",
		hash: "paths"
	},
	{
		label: "Momentum",
		to: "/",
		hash: "momentum"
	},
	{
		label: "The Programme",
		to: "/programme",
		hash: void 0
	}
];
function Nav() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const root = document.querySelector(".snap-root") ?? window;
		const target = root === window ? window : root;
		const onScroll = () => {
			const y = target === window ? window.scrollY : target.scrollTop;
			setScrolled(y > 40);
		};
		target.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		return () => target.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-border bg-ink/85 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)]" : "border-b border-transparent"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-90 flex h-[4.5rem] items-center justify-between md:h-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-8 lg:gap-9 md:flex",
					children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: "link-hover text-[0.8rem] font-medium tracking-wide text-cream/70",
						children: l.label
					}, l.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/programme",
						className: "btn-gold px-5 py-2.5 text-[0.8rem]",
						children: "Founding Agent"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "grid h-11 w-11 place-items-center rounded-lg border border-border text-cream transition-colors hover:border-gold hover:text-gold md:hidden",
					onClick: () => setOpen((v) => !v),
					"aria-label": "Toggle menu",
					"aria-expanded": open,
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 18 })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: {
				opacity: 0,
				height: 0
			},
			animate: {
				opacity: 1,
				height: "auto"
			},
			exit: {
				opacity: 0,
				height: 0
			},
			transition: {
				duration: .3,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "overflow-hidden border-t border-border bg-ink/95 backdrop-blur-xl md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "container-90 flex flex-col gap-1 py-4",
				children: [links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: l.to,
					onClick: () => setOpen(false),
					className: "rounded-lg px-3 py-3.5 text-cream/80 transition-colors hover:bg-secondary hover:text-gold",
					children: l.label
				}, l.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/programme",
					onClick: () => setOpen(false),
					className: "btn-gold mt-2 justify-center py-3.5",
					children: "Apply as a Founding Agent"
				})]
			})
		}) })]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "snap-section border-t border-border bg-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-90 section-pad",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-10 md:grid-cols-3 md:gap-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-sm text-sm leading-relaxed text-cream/60 md:mt-6",
								children: "The UK's property intelligence platform. Live market signals, smarter search and agent-grade tools — reshaping how Britain moves house."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 flex gap-3 md:mt-6",
								children: [
									{
										Icon: Instagram,
										label: "Instagram",
										href: "https://instagram.com"
									},
									{
										Icon: Facebook,
										label: "Facebook",
										href: "https://facebook.com"
									},
									{
										Icon: Linkedin,
										label: "LinkedIn",
										href: "https://linkedin.com"
									}
								].map(({ Icon, label, href }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": label,
									className: "grid h-10 w-10 place-items-center rounded-full border border-border text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 17 })
								}, label))
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "eyebrow",
							children: "Explore"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-4 space-y-3 text-sm text-cream/70 md:mt-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "link-hover",
									children: "Home"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/programme",
									className: "link-hover",
									children: "The Programme"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/programme",
									className: "link-hover",
									children: "Founding Agents"
								}) })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "eyebrow",
							children: "Contact"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-4 space-y-3 text-sm text-cream/70 md:mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+441234567890",
								className: "link-hover flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									size: 15,
									className: "shrink-0 text-gold"
								}), " +44 (0) 1234 567 890"]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "mailto:hello@thelatesthomes.co.uk",
								className: "link-hover flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									size: 15,
									className: "shrink-0 text-gold"
								}), " hello@thelatesthomes.co.uk"]
							}) })]
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 h-px w-full gold-divider opacity-40 md:mt-12" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col items-center justify-between gap-4 text-center text-xs text-cream/50 sm:flex-row sm:text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" The Latest Homes · Founded by Patrick Kneath"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"This website is powered by",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://theinnovations.tech/",
							target: "_blank",
							rel: "noreferrer",
							className: "link-hover font-semibold text-gold",
							children: "The Innovations"
						})
					] })]
				})
			]
		})
	});
}
/**
* Enables Lenis smooth scrolling on the window scroller. Paired with CSS
* scroll-snap (proximity) so sections gently lock without fighting the
* inertia. Respects reduced-motion.
*/
function useSmoothScroll() {
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const lenis = new Lenis({
			duration: 1.1,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true,
			touchMultiplier: 1.6
		});
		let raf = 0;
		const loop = (time) => {
			lenis.raf(time);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(raf);
			lenis.destroy();
		};
	}, []);
}
var container = {
	hidden: {},
	show: { transition: {
		staggerChildren: .1,
		delayChildren: .04
	} }
};
var item = {
	hidden: {
		opacity: 0,
		y: 24
	},
	show: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .7,
			ease: [
				.22,
				1,
				.36,
				1
			]
		}
	}
};
function Reveal({ children, className, as = "div" }) {
	const ref = (0, import_react.useRef)(null);
	const reduceMotion = useReducedMotion();
	const inView = useInView(ref, {
		once: true,
		margin: "-8% 0px -8% 0px"
	});
	const MotionTag = motion[as];
	if (reduceMotion) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(as, {
		className,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionTag, {
		ref,
		variants: container,
		initial: "hidden",
		animate: inView ? "show" : "hidden",
		className,
		children
	});
}
function RevealItem({ children, className }) {
	if (useReducedMotion()) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		variants: item,
		className,
		children
	});
}
function Counter({ to, suffix = "", prefix = "", decimals = 0, duration = 1600 }) {
	const ref = (0, import_react.useRef)(null);
	const inView = useInView(ref, {
		once: true,
		margin: "-20% 0px"
	});
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!inView) return;
		let raf = 0;
		const start = performance.now();
		const tick = (now) => {
			const p = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - p, 3);
			setValue(to * eased);
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		inView,
		to,
		duration
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		children: [
			prefix,
			value.toLocaleString("en-GB", {
				minimumFractionDigits: decimals,
				maximumFractionDigits: decimals
			}),
			suffix
		]
	});
}
//#endregion
export { RevealItem as a, Reveal as i, Footer as n, useSmoothScroll as o, Nav as r, Counter as t };
