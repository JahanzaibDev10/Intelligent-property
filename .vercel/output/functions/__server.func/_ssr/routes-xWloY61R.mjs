import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useScroll, n as useReducedMotion, o as AnimatePresence, r as useTransform } from "../_libs/framer-motion.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { A as ArrowRight, C as Compass, D as BellRing, E as Building2, M as Activity, O as BadgeCheck, S as Crown, T as ChartLine, a as Search, c as Mouse, d as MapPinned, f as MapPin, g as Layers, i as Sparkles, j as ArrowLeft, k as ArrowUpRight, m as Lock, n as Users, o as Rocket, r as TrendingUp, u as Megaphone, v as House, w as Check, x as EyeOff, y as HandCoins } from "../_libs/lucide-react.mjs";
import { a as RevealItem, i as Reveal, n as Footer, o as useSmoothScroll, r as Nav, t as Counter } from "./Counter-DzaFVuUF.mjs";
import { t as useEmblaCarousel } from "../_libs/embla-carousel-react+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-xWloY61R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Lightweight canvas "intelligence network" — glowing nodes drifting and
* connecting, evoking live market signals rather than a literal house render.
* Degrades to a static gold gradient on small screens / reduced motion.
*/
function HeroNodes() {
	const canvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let raf = 0;
		let w = 0;
		let h = 0;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		let nodes = [];
		const mouse = {
			x: -9999,
			y: -9999
		};
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			w = rect.width;
			h = rect.height;
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const count = Math.min(64, Math.max(26, Math.floor(w * h / 26e3)));
			nodes = Array.from({ length: count }, () => ({
				x: Math.random() * w,
				y: Math.random() * h,
				vx: (Math.random() - .5) * .28,
				vy: (Math.random() - .5) * .28,
				r: Math.random() * 1.6 + .8,
				pulse: Math.random() * Math.PI * 2
			}));
		};
		const gold = "201, 162, 75";
		const cream = "245, 241, 232";
		const draw = () => {
			ctx.clearRect(0, 0, w, h);
			const linkDist = Math.min(190, w / 6);
			for (let i = 0; i < nodes.length; i++) {
				const n = nodes[i];
				if (!reduce) {
					n.x += n.vx;
					n.y += n.vy;
					n.pulse += .02;
				}
				if (n.x < 0 || n.x > w) n.vx *= -1;
				if (n.y < 0 || n.y > h) n.vy *= -1;
				for (let j = i + 1; j < nodes.length; j++) {
					const m = nodes[j];
					const dx = n.x - m.x;
					const dy = n.y - m.y;
					const dist = Math.hypot(dx, dy);
					if (dist < linkDist) {
						const a = (1 - dist / linkDist) * .32;
						ctx.strokeStyle = `rgba(${cream}, ${a})`;
						ctx.lineWidth = .6;
						ctx.beginPath();
						ctx.moveTo(n.x, n.y);
						ctx.lineTo(m.x, m.y);
						ctx.stroke();
					}
				}
				const mdx = n.x - mouse.x;
				const mdy = n.y - mouse.y;
				const mdist = Math.hypot(mdx, mdy);
				if (mdist < 160) {
					const a = (1 - mdist / 160) * .5;
					ctx.strokeStyle = `rgba(${gold}, ${a})`;
					ctx.lineWidth = .8;
					ctx.beginPath();
					ctx.moveTo(n.x, n.y);
					ctx.lineTo(mouse.x, mouse.y);
					ctx.stroke();
				}
			}
			for (const n of nodes) {
				const glow = (Math.sin(n.pulse) + 1) / 2;
				const isGold = n.r > 1.9;
				const color = isGold ? gold : cream;
				ctx.beginPath();
				ctx.arc(n.x, n.y, n.r + glow * .8, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${color}, ${.5 + glow * .5})`;
				ctx.shadowBlur = isGold ? 14 : 6;
				ctx.shadowColor = `rgba(${color}, 0.8)`;
				ctx.fill();
				ctx.shadowBlur = 0;
			}
			raf = requestAnimationFrame(draw);
		};
		const onMove = (e) => {
			const rect = canvas.getBoundingClientRect();
			mouse.x = e.clientX - rect.left;
			mouse.y = e.clientY - rect.top;
		};
		const onLeave = () => {
			mouse.x = -9999;
			mouse.y = -9999;
		};
		resize();
		window.addEventListener("resize", resize);
		window.addEventListener("mousemove", onMove);
		window.addEventListener("mouseout", onLeave);
		raf = requestAnimationFrame(draw);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
			window.removeEventListener("mousemove", onMove);
			window.removeEventListener("mouseout", onLeave);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "absolute inset-0 h-full w-full",
		"aria-hidden": "true"
	});
}
var hero_aerial_default = "/assets/hero-aerial-BoGzmwwv.jpg";
function Hero() {
	const reduceMotion = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "hero",
		className: "snap-section relative flex min-h-[100dvh] w-full items-center overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 img-zoom",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: hero_aerial_default,
						alt: "Aerial view of a British town at dusk",
						width: 1920,
						height: 1200,
						className: "h-full w-full object-cover opacity-40"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-ink/70 via-emerald-deep/70 to-ink" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,transparent,var(--color-ink))]" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 hidden md:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroNodes, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-[-20%] top-[-10%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.28),transparent_70%)] blur-2xl md:hidden" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-90 relative z-10 w-full py-24 md:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: reduceMotion ? false : {
						opacity: 0,
						y: 28
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .9,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "mx-auto flex max-w-4xl flex-col items-center justify-center text-center lg:max-w-5xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							initial: reduceMotion ? false : {
								opacity: 0,
								y: 16
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .7,
								delay: .1,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "eyebrow",
							children: "The UK's Property Intelligence Platform"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
							initial: reduceMotion ? false : {
								opacity: 0,
								y: 24
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .85,
								delay: .18,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "mt-5 font-display text-[clamp(2.4rem,6.5vw,5.75rem)] font-normal leading-[0.98] tracking-[-0.02em] text-cream text-balance text-shadow-deep md:mt-6",
							children: ["Changing how Britain ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "italic text-gold",
								children: "moves house."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
							initial: reduceMotion ? false : {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .8,
								delay: .28,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/70 md:mt-7 md:text-lg",
							children: "Live market intelligence, buyer–seller matching and agent-grade tools — in one platform built for how property actually works."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: reduceMotion ? false : {
								opacity: 0,
								y: 18
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								duration: .75,
								delay: .38,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/",
								hash: "platform",
								className: "btn-gold group",
								children: ["Explore the Platform", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 17,
									className: "transition-transform group-hover:translate-x-1"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/programme",
								className: "btn-outline",
								children: "Join as a Founding Agent"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: reduceMotion ? false : { opacity: 0 },
				animate: { opacity: 1 },
				transition: {
					delay: 1.2,
					duration: .6
				},
				className: "absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/50 md:bottom-8",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mouse, {
						size: 20,
						strokeWidth: 1.4
					}),
					!reduceMotion && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						animate: { y: [
							0,
							6,
							0
						] },
						transition: {
							duration: 1.6,
							repeat: Infinity,
							ease: "easeInOut"
						},
						className: "text-[0.6rem] tracking-[0.3em]",
						children: "SCROLL"
					}),
					reduceMotion && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[0.6rem] tracking-[0.3em]",
						children: "SCROLL"
					})
				]
			})
		]
	});
}
var points = [
	{
		Icon: TrendingUp,
		value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
			to: 40,
			suffix: "%+"
		}),
		title: "Rising portal costs",
		body: "Legacy portals raise fees year after year while agents absorb the squeeze — paying more to reach the same buyers."
	},
	{
		Icon: Layers,
		value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
			to: 1,
			suffix: " of many"
		}),
		title: "Zero differentiation",
		body: "Every listing looks identical in a sea of tiles. Great agents and standout homes disappear into the template."
	},
	{
		Icon: EyeOff,
		value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
			to: 0,
			prefix: "~",
			suffix: "%"
		}),
		title: "Opaque exposure",
		body: "No clarity on who sees your property, when, or why. Decisions get made in the dark, without the data that matters."
	}
];
function Problem() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "problem",
		className: "snap-section relative flex min-h-[100dvh] items-center bg-emerald-deep section-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "The old model is broken"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-5 font-display text-[clamp(2rem,4.5vw,3.6rem)] font-normal leading-[1.05] tracking-[-0.02em] text-cream text-balance",
						children: [
							"The portal era priced out agents and",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: "underserved everyone."
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-2xl text-lg leading-relaxed text-cream/60",
						children: "For two decades the industry paid rising fees for a shrinking edge. We started from a simple question: what would a property platform look like if it were built now?"
					}) })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6",
				children: points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "card-premium group h-full p-7 md:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-xl border border-gold/30 bg-emerald text-gold transition-colors group-hover:bg-gold group-hover:text-ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.Icon, {
								size: 22,
								strokeWidth: 1.6
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 font-display text-4xl font-medium text-gold",
							children: p.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 text-lg font-bold text-cream",
							children: p.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-cream/55",
							children: p.body
						})
					]
				}) }, p.title))
			})]
		})
	});
}
var features = [
	{
		Icon: Activity,
		title: "Live market signals",
		body: "Price movement, demand and days-to-sell updating in real time across every postcode."
	},
	{
		Icon: Users,
		title: "Buyer–seller matching",
		body: "Intelligent matching surfaces the right buyers for each home before it ever hits the open market."
	},
	{
		Icon: Search,
		title: "Agent dashboard",
		body: "One command centre for listings, exposure analytics and enquiries — clarity, finally."
	}
];
function DashboardMock() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-ink/90 shadow-panel transition-shadow duration-500 hover:shadow-gold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 border-b border-border px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-cream/20" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-cream/20" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-3 rounded-full bg-gold/60" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-4 flex flex-1 items-center gap-2 rounded-md border border-border bg-emerald-deep/60 px-3 py-1.5 text-[0.65rem] text-cream/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 11 }), " app.thelatesthomes.co.uk / intelligence"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 p-5 sm:grid-cols-[1.3fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-xl border border-border bg-emerald-deep p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[0.7rem] font-semibold tracking-wide text-cream/70",
						children: "Surrey · Live demand"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-gold/15 px-2 py-0.5 text-[0.6rem] font-semibold text-gold",
						children: "● LIVE"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-4 h-40 w-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 300 160",
						className: "h-full w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
								id: "grid",
								width: "24",
								height: "24",
								patternUnits: "userSpaceOnUse",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M24 0H0V24",
									fill: "none",
									stroke: "rgba(245,241,232,0.06)",
									strokeWidth: "1"
								})
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								width: "300",
								height: "160",
								fill: "url(#grid)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M20 120 Q80 40 150 80 T280 50",
								fill: "none",
								stroke: "rgba(201,162,75,0.5)",
								strokeWidth: "1.5"
							}),
							[
								[60, 90],
								[150, 80],
								[220, 60],
								[110, 120],
								[250, 110]
							].map(([x, y], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: x,
								cy: y,
								r: "10",
								fill: "rgba(201,162,75,0.12)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: x,
								cy: y,
								r: "3.5",
								fill: "#C9A24B"
							})] }, i))
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute right-2 top-2 flex items-center gap-1 rounded-md bg-ink/70 px-2 py-1 text-[0.6rem] text-cream/70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							size: 10,
							className: "text-gold"
						}), " 342 active buyers"]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [[
					{
						label: "Avg. days to sell",
						value: "18",
						delta: "-24%",
						up: true
					},
					{
						label: "New matches today",
						value: "27",
						delta: "+12",
						up: true
					},
					{
						label: "Listing views",
						value: "4.1k",
						delta: "+38%",
						up: true
					}
				].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded-xl border border-border bg-card/70 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[0.62rem] uppercase tracking-wide text-cream/40",
						children: c.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 font-display text-2xl font-medium text-cream",
						children: c.value
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 rounded-full bg-gold/15 px-2 py-1 text-[0.62rem] font-semibold text-gold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 11 }),
							" ",
							c.delta
						]
					})]
				}, c.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {
						size: 16,
						className: "text-gold"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[0.72rem] font-semibold text-cream",
						children: "Hawthorne House matched to 3 verified buyers"
					})]
				})]
			})]
		})]
	});
}
function Platform() {
	const ref = (0, import_react.useRef)(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"]
	});
	const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "platform",
		ref,
		className: "snap-section relative flex min-h-[100dvh] items-center bg-background section-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-90 grid-two-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "The Platform"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance",
					children: ["Intelligence, not just ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: "listings."
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-md text-lg leading-relaxed text-cream/60",
					children: "Every home, buyer and market moves through one intelligent layer — so decisions are made on signal, not guesswork."
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-9 space-y-6",
					children: features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/30 text-gold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.Icon, {
								size: 19,
								strokeWidth: 1.6
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-bold text-cream",
							children: f.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed text-cream/55",
							children: f.body
						})] })]
					}) }, f.title))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				style: { y },
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-6 rounded-3xl bg-[radial-gradient(circle_at_70%_20%,rgba(201,162,75,0.18),transparent_60%)] blur-xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardMock, {})
				})]
			})]
		})
	});
}
var paths = {
	agents: {
		label: "For Agents",
		heading: "Grow your brand, own your market.",
		copy: "Founding members shape the platform and lead their region — with tools built to win instructions, not just list them.",
		features: [
			{
				Icon: Megaphone,
				title: "Amplified exposure",
				body: "Your listings surfaced to matched, intent-led buyers first."
			},
			{
				Icon: ChartLine,
				title: "Real exposure data",
				body: "See exactly who's viewing, saving and enquiring — in real time."
			},
			{
				Icon: BadgeCheck,
				title: "Founding perks",
				body: "Locked rates, priority placement and a permanent founding badge."
			},
			{
				Icon: Building2,
				title: "Brand-first profiles",
				body: "Distinctive agent pages that make you stand out, not blend in."
			}
		]
	},
	movers: {
		label: "For Home Movers",
		heading: "A smarter way to find home.",
		copy: "Search that understands the market you're moving into — with local insight most portals never show you.",
		features: [
			{
				Icon: Compass,
				title: "Intelligent search",
				body: "Results ranked by what actually fits your life, not the highest bidder."
			},
			{
				Icon: MapPinned,
				title: "Deep local insight",
				body: "Schools, transport, demand and value trends, street by street."
			},
			{
				Icon: BellRing,
				title: "Instant match alerts",
				body: "Be the first to know when the right home reaches the market."
			},
			{
				Icon: Sparkles,
				title: "Verified & clear",
				body: "Honest listings, transparent pricing, zero portal noise."
			}
		]
	}
};
function Paths() {
	const [active, setActive] = (0, import_react.useState)("agents");
	const data = paths[active];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "paths",
		className: "snap-section relative flex min-h-[100dvh] items-center bg-emerald-deep section-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-90",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "flex flex-col items-center text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "Two paths, one platform"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance",
						children: "Built for both sides of the move."
					}) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex rounded-full border border-border bg-card/60 p-1",
						children: Object.keys(paths).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActive(k),
							className: `relative rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors ${active === k ? "text-ink" : "text-cream/60 hover:text-cream"}`,
							children: [active === k && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "path-pill",
								className: "absolute inset-0 rounded-full bg-gold",
								transition: {
									type: "spring",
									stiffness: 400,
									damping: 34
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative",
								children: paths[k].label
							})]
						}, k))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -12
						},
						transition: {
							duration: .4,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "mt-10 grid-two-col lg:mt-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-3xl font-normal leading-tight text-cream text-balance",
									children: data.heading
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-5 h-px w-24 gold-divider" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 max-w-sm text-lg leading-relaxed text-cream/60",
									children: data.copy
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-2 sm:gap-5",
							children: data.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-premium group p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.Icon, {
										size: 22,
										strokeWidth: 1.6,
										className: "text-gold transition-transform group-hover:scale-110"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mt-4 font-bold text-cream",
										children: f.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm leading-relaxed text-cream/55",
										children: f.body
									})
								]
							}, f.title))
						})]
					}, active)
				})
			]
		})
	});
}
var benefits = [
	{
		Icon: Crown,
		n: "01",
		title: "Founding status, forever",
		body: "A permanent founding badge and a seat at the table as the platform is built around real agents."
	},
	{
		Icon: Lock,
		n: "02",
		title: "Locked founding rate",
		body: "Lifetime pricing that never rises — while everyone who joins later pays the standard rate."
	},
	{
		Icon: Rocket,
		n: "03",
		title: "Priority placement",
		body: "First access to intelligent matching and top-of-market exposure in your region."
	},
	{
		Icon: HandCoins,
		n: "04",
		title: "Shape the roadmap",
		body: "Direct line to the founders. The features you need, prioritised — because you helped design them."
	}
];
function Programme() {
	const [emblaRef, embla] = useEmblaCarousel({
		align: "start",
		loop: false
	});
	const [canPrev, setCanPrev] = (0, import_react.useState)(false);
	const [canNext, setCanNext] = (0, import_react.useState)(true);
	const onSelect = (0, import_react.useCallback)(() => {
		if (!embla) return;
		setCanPrev(embla.canScrollPrev());
		setCanNext(embla.canScrollNext());
	}, [embla]);
	(0, import_react.useEffect)(() => {
		if (!embla) return;
		onSelect();
		embla.on("select", onSelect).on("reInit", onSelect);
	}, [embla, onSelect]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "programme",
		className: "snap-section relative flex min-h-[100dvh] items-center bg-background section-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-90",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "flex flex-col items-start justify-between gap-8 md:flex-row md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "The Founding Agent Programme"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.02em] text-cream text-balance",
								children: [
									"Only ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gold",
										children: "20 Founding Agents."
									}),
									" Then the door closes."
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-lg leading-relaxed text-cream/60",
								children: "We're partnering with a select group of agents to launch. Founding members define the standard — and keep the advantages for life."
							}) })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => embla?.scrollPrev(),
							disabled: !canPrev,
							"aria-label": "Previous",
							className: "grid h-12 w-12 place-items-center rounded-full border border-border text-cream transition-colors hover:border-gold hover:text-gold disabled:opacity-30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => embla?.scrollNext(),
							disabled: !canNext,
							"aria-label": "Next",
							className: "grid h-12 w-12 place-items-center rounded-full border border-border text-cream transition-colors hover:border-gold hover:text-gold disabled:opacity-30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })
						})]
					}) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 overflow-hidden",
					ref: emblaRef,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-6",
						children: benefits.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "card-premium group relative min-w-0 flex-[0_0_85%] p-7 sm:flex-[0_0_46%] lg:flex-[0_0_31%] md:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-12 w-12 place-items-center rounded-xl border border-gold/30 text-gold transition-colors group-hover:bg-gold group-hover:text-ink",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(b.Icon, {
											size: 22,
											strokeWidth: 1.6
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-3xl font-normal text-cream/15",
										children: b.n
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-8 text-xl font-bold text-cream",
									children: b.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-cream/55",
									children: b.body
								})
							]
						}, b.n))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					className: "mt-12",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/programme",
						className: "btn-gold group",
						children: ["Apply as a Founding Agent", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
					}) })
				})
			]
		})
	});
}
var regions = [
	{
		name: "Hampshire",
		x: 130,
		y: 250
	},
	{
		name: "Surrey",
		x: 220,
		y: 200
	},
	{
		name: "Sussex",
		x: 250,
		y: 300
	},
	{
		name: "Kent",
		x: 340,
		y: 220
	}
];
function Momentum() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "momentum",
		className: "snap-section relative flex min-h-[100dvh] items-center bg-emerald-deep section-pad",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-90",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "grid-two-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "Momentum"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-cream text-balance",
						children: [
							"Building in the open, launching in the",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: "South East."
							})
						]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-lg leading-relaxed text-cream/60",
						children: "A growing community, a platform in active beta, and a first region going live — Hampshire, Surrey, Sussex and Kent lead the rollout."
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid grid-cols-3 gap-4",
						children: [
							{
								v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
									to: 12,
									suffix: "k+"
								}),
								l: "Community following"
							},
							{
								v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Beta" }),
								l: "Platform status"
							},
							{
								v: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, { to: 2026 }),
								l: "Launch year"
							}
						].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "card-premium p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-3xl font-medium text-gold",
								children: s.v
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 text-[0.7rem] uppercase tracking-wide text-cream/45",
								children: s.l
							})]
						}) }, i))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.14),transparent_65%)] blur-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 460 440",
						className: "relative w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M70 180 Q120 120 200 130 Q290 100 360 150 Q420 180 400 260 Q380 340 300 360 Q220 400 150 350 Q80 320 70 250 Z",
								fill: "rgba(245,241,232,0.03)",
								stroke: "rgba(245,241,232,0.18)",
								strokeWidth: "1.4"
							}),
							regions.map((r, i) => regions.slice(i + 1).map((s, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: r.x,
								y1: r.y,
								x2: s.x,
								y2: s.y,
								stroke: "rgba(201,162,75,0.25)",
								strokeWidth: "1",
								strokeDasharray: "3 4"
							}, `${i}-${j}`))),
							regions.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: r.x,
									cy: r.y,
									r: "16",
									fill: "rgba(201,162,75,0.12)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("animate", {
										attributeName: "r",
										values: "12;20;12",
										dur: "3s",
										repeatCount: "indefinite"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: r.x,
									cy: r.y,
									r: "5",
									fill: "#C9A24B"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
									x: r.x,
									y: r.y - 22,
									textAnchor: "middle",
									fill: "#F5F1E8",
									fontSize: "13",
									fontFamily: "Manrope, sans-serif",
									fontWeight: "600",
									children: r.name
								})
							] }, r.name))
						]
					})]
				}) })]
			})
		})
	});
}
function FinalCTA() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const onSubmit = (e) => {
		e.preventDefault();
		if (!email.trim()) return;
		setSubmitted(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "waitlist",
		className: "snap-section relative flex min-h-[100dvh] items-center overflow-hidden bg-ink section-pad-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.16),transparent_65%)] blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-90 relative",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "mx-auto max-w-3xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "Join the movement"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-6 font-display text-[clamp(2.4rem,6vw,5rem)] font-normal leading-[1] tracking-[-0.02em] text-gold text-balance",
						children: "Be first through the door."
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg leading-relaxed text-cream/70",
						children: "Join the waitlist for early access to the platform and the Founding Agent Programme."
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto mt-10 max-w-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							mode: "wait",
							children: submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									scale: .96
								},
								animate: {
									opacity: 1,
									scale: 1
								},
								className: "flex items-center justify-center gap-3 rounded-full border border-gold/40 bg-gold/10 px-6 py-4 text-cream",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-full bg-gold text-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 })
								}), "You're on the list — we'll be in touch."]
							}, "done") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
								onSubmit,
								initial: { opacity: 1 },
								exit: { opacity: 0 },
								className: "flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "your@email.co.uk",
									className: "w-full flex-1 rounded-full border border-border bg-card/60 px-6 py-4 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "btn-gold group",
									children: ["Request access", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
								})]
							}, "form")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs text-cream/40",
							children: "No spam. Founding places are limited to 20 agents."
						})]
					}) })
				]
			})
		})]
	});
}
function Index() {
	useSmoothScroll();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Problem, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Platform, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paths, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Programme, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Momentum, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Index as component };
