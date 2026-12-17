import React, { useEffect, useRef } from "react"

const INITIAL_POSITIONS = [
	{ x: -4, y: 0 },
	{ x: -4, y: 0 },
	{ x: 20, y: -8 },
	{ x: 20, y: -8 },
]

const AnimatedBackground = () => {
	const blobRefs = useRef([])

	useEffect(() => {
		// Respect users who ask for less motion
		if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

		let ticking = false
		let frameId

		// Throttled to one update per animation frame. The previous version
		// re-scheduled itself from inside requestAnimationFrame, which left an
		// ever-growing number of loops running after the first scroll.
		const update = () => {
			const scroll = window.scrollY
			blobRefs.current.forEach((blob, index) => {
				if (!blob) return
				const { x, y } = INITIAL_POSITIONS[index]
				const xOffset = Math.sin(scroll / 100 + index * 0.5) * 340
				const yOffset = Math.cos(scroll / 100 + index * 0.5) * 40
				blob.style.transform = `translate3d(${x + xOffset}px, ${y + yOffset}px, 0)`
			})
			ticking = false
		}

		const onScroll = () => {
			if (ticking) return
			ticking = true
			frameId = requestAnimationFrame(update)
		}

		window.addEventListener("scroll", onScroll, { passive: true })
		return () => {
			window.removeEventListener("scroll", onScroll)
			cancelAnimationFrame(frameId)
		}
	}, [])

	const blobClass = "absolute rounded-full mix-blend-multiply filter blur-[128px] transition-transform duration-[1400ms] ease-out will-change-transform"

	return (
		<div className="fixed inset-0 pointer-events-none" aria-hidden="true">
			<div className="absolute inset-0">
				<div ref={(el) => (blobRefs.current[0] = el)} className={`${blobClass} top-0 -left-4 md:w-96 md:h-96 w-72 h-72 bg-purple-500 opacity-40 md:opacity-20`} />
				<div ref={(el) => (blobRefs.current[1] = el)} className={`${blobClass} top-0 -right-4 w-96 h-96 bg-cyan-500 opacity-40 md:opacity-20 hidden sm:block`} />
				<div ref={(el) => (blobRefs.current[2] = el)} className={`${blobClass} -bottom-8 left-[-40%] md:left-20 w-96 h-96 bg-blue-500 opacity-40 md:opacity-20`} />
				<div ref={(el) => (blobRefs.current[3] = el)} className={`${blobClass} -bottom-10 right-20 w-96 h-96 bg-blue-500 opacity-20 md:opacity-10 hidden sm:block`} />
			</div>
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f10_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f10_1px,transparent_1px)] bg-[size:24px_24px]" />
		</div>
	)
}

export default AnimatedBackground
