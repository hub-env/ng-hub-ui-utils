import { ElementRef } from '@angular/core';
import type { ConnectionPosition } from './connection-position';
import type { HorizontalConnectionPos } from './horizontal-connection-pos';
import type { VerticalConnectionPos } from './vertical-connection-pos';
import { hubClampToViewport, hubFitsInViewport, hubViewportOf } from './viewport-fit';

/**
 * Positions an overlay container relative to an origin element.
 * The first configured position that fits within the viewport is applied.
 */
export class OverlayPosition {
	private _origin: ElementRef | HTMLElement | null = null;

	/** The candidate last applied, so a crossing can be told from an ordinary re-anchor. */
	private _appliedSide: string | null = null;

	/** Handle of the timer that disarms the flip transition. */
	private _flipTimer = 0;
	private _positions: ConnectionPosition[] = [];
	private _direction: 'ltr' | 'rtl' | null = null;
	private _positionChange?: (position: ConnectionPosition) => void;

	/**
	 * Registers a callback fired when the candidate in use changes, and on the first placement.
	 * A panel that restyles itself per side (a flipped menu loses its top radius) needs to hear
	 * about the flip, including the ones a scroll causes long after opening. One callback; the
	 * last registered replaces the previous.
	 *
	 * @param callback Receives the candidate now applied.
	 * @returns This position instance for chaining.
	 */
	onPositionChange(callback: (position: ConnectionPosition) => void): this {
		this._positionChange = callback;
		return this;
	}

	/**
	 * Forces the writing direction used to resolve `start` and `end`.
	 *
	 * Rarely needed: left unset, the direction is read from the origin element itself, which is
	 * what a field inside an RTL container reports. Set it only when the overlay must follow a
	 * direction its origin does not have.
	 *
	 * @param direction Writing direction, or `null` to go back to reading the origin's.
	 * @returns This position instance for chaining.
	 */
	withDirection(direction: 'ltr' | 'rtl' | null): this {
		this._direction = direction;
		return this;
	}

	/**
	 * Sets the origin element used to position the overlay.
	 *
	 * @param origin Element reference or HTMLElement.
	 * @returns This position instance for chaining.
	 */
	flexibleConnectedTo(origin: ElementRef | HTMLElement): this {
		this._origin = origin;
		return this;
	}

	/**
	 * The element this overlay is anchored to, resolved to a plain node.
	 *
	 * Exposed because the strategy is the only place that knows what the panel is connected to,
	 * and the overlay has to watch that element to keep up with it when it moves.
	 *
	 * @returns The origin element, or `null` while none has been set.
	 */
	get origin(): HTMLElement | null {
		if (!this._origin) {
			return null;
		}

		return this._origin instanceof ElementRef ? this._origin.nativeElement : this._origin;
	}

	/**
	 * Sets the preferred positions for the overlay.
	 * The order of the array determines the fallback priority.
	 *
	 * @param positions Array of position configurations.
	 * @returns This position instance for chaining.
	 */
	withPositions(positions: ConnectionPosition[]): this {
		this._positions = positions;
		return this;
	}

	/**
	 * Applies the calculated position to the overlay element.
	 *
	 * @param overlayElement The overlay container element.
	 */
	apply(overlayElement: HTMLElement): void {
		if (!this._origin) {
			return;
		}

		const originElement = this._origin instanceof ElementRef ? this._origin.nativeElement : this._origin;
		const originRect = originElement.getBoundingClientRect();
		// `start` and `end` are logical: under RTL they name the right and the left edge. Read from
		// the origin rather than from the document, so a field inside an RTL island is positioned by
		// the direction it is actually laid out in.
		// The computed style is read through the origin's own view, not the global one: on a server
		// render there is no `window`, and inside an iframe the global would be the wrong document.
		const originView = originElement.ownerDocument?.defaultView ?? null;
		const isRtl =
			this._direction === 'rtl' ||
			(this._direction === null && originView?.getComputedStyle(originElement).direction === 'rtl');

		// Try each position until we find one that fits in the viewport
		for (const position of this._positions) {
			const coords = this._calculatePosition(originRect, overlayElement, position, isRtl);

			if (this._fitsInViewport(coords, overlayElement)) {
				this._applyPosition(overlayElement, coords, position);
				return;
			}
		}

		// No candidate fits: keep the first one's side, but slide it along the inline axis until it is
		// on screen. A wide panel hung from a trigger in the middle of a phone toolbar overflows on
		// one edge whichever way it aligns, and no flip cures that. The block axis is left alone: the
		// panel caps its own height, and moving it up would cover the trigger.
		if (this._positions.length > 0) {
			const coords = this._calculatePosition(originRect, overlayElement, this._positions[0], isRtl);
			const viewport = hubViewportOf(overlayElement);
			const x = viewport ? hubClampToViewport(coords, overlayElement.getBoundingClientRect(), viewport).x : coords.x;
			this._applyPosition(overlayElement, { x, y: coords.y }, this._positions[0]);
		}
	}

	/**
	 * Calculates the position coordinates based on the configuration.
	 *
	 * @param originRect Bounding rectangle of the origin element.
	 * @param overlayElement The overlay element.
	 * @param position Position configuration.
	 * @returns Calculated x and y coordinates.
	 */
	private _calculatePosition(
		originRect: DOMRect,
		overlayElement: HTMLElement,
		position: ConnectionPosition,
		isRtl: boolean
	): { x: number; y: number } {
		const overlayRect = overlayElement.getBoundingClientRect();

		// Calculate origin point
		let x = this._getOriginX(originRect, position.originX, isRtl);
		let y = this._getOriginY(originRect, position.originY);

		// Adjust for overlay alignment
		x -= this._getOverlayX(overlayRect, position.overlayX, isRtl);
		y -= this._getOverlayY(overlayRect, position.overlayY);

		// Apply offsets
		if (position.offsetX) {
			x += position.offsetX;
		}
		if (position.offsetY) {
			y += position.offsetY;
		}

		return { x, y };
	}

	/**
	 * Gets the X coordinate for the origin point.
	 */
	private _getOriginX(rect: DOMRect, position: HorizontalConnectionPos, isRtl: boolean): number {
		switch (position) {
			case 'start':
				return isRtl ? rect.right : rect.left;
			case 'center':
				return rect.left + rect.width / 2;
			case 'end':
				return isRtl ? rect.left : rect.right;
		}
	}

	/**
	 * Gets the Y coordinate for the origin point.
	 */
	private _getOriginY(rect: DOMRect, position: VerticalConnectionPos): number {
		switch (position) {
			case 'top':
				return rect.top;
			case 'center':
				return rect.top + rect.height / 2;
			case 'bottom':
				return rect.bottom;
		}
	}

	/**
	 * Gets the X offset for the overlay alignment.
	 */
	private _getOverlayX(rect: DOMRect, position: HorizontalConnectionPos, isRtl: boolean): number {
		switch (position) {
			case 'start':
				return isRtl ? rect.width : 0;
			case 'center':
				return rect.width / 2;
			case 'end':
				return isRtl ? 0 : rect.width;
		}
	}

	/**
	 * Gets the Y offset for the overlay alignment.
	 */
	private _getOverlayY(rect: DOMRect, position: VerticalConnectionPos): number {
		switch (position) {
			case 'top':
				return 0;
			case 'center':
				return rect.height / 2;
			case 'bottom':
				return rect.height;
		}
	}

	/**
	 * Checks if the overlay fits within the viewport at the given coordinates.
	 *
	 * The arithmetic itself lives in `viewport-fit`, shared with the tooltip: this package used to
	 * hold two answers to the question and only one of them knew about the window.
	 */
	private _fitsInViewport(coords: { x: number; y: number }, overlayElement: HTMLElement): boolean {
		const viewport = hubViewportOf(overlayElement);

		// With no view there is no viewport to fit into, so no candidate position can be proven to
		// fit and the caller falls back to the first one — which is what a server render should emit.
		if (!viewport) {
			return false;
		}

		return hubFitsInViewport(coords, overlayElement.getBoundingClientRect(), viewport);
	}

	/**
	 * Applies the calculated position, and lets a CHANGE OF SIDE glide where a re-anchor jumps.
	 *
	 * The panel is re-placed on every scroll, resize and layout move, so a blanket transition on
	 * `top` would leave it trailing its trigger by the length of the transition — a menu that lags
	 * behind the button it belongs to reads as broken. What is worth animating is the other thing
	 * this method does: the moment the overlay gives up the side it was asked for and crosses to the
	 * opposite one. That is a decision, it happens once, and without it the flip is indistinguishable
	 * from the panel simply following the scroll.
	 *
	 * So the transition is armed for that one frame and cleared as soon as it has played. The
	 * duration is a token, and `prefers-reduced-motion` turns it off — a panel that jumps is a
	 * nuisance, a panel that slides when somebody asked for no motion is a symptom.
	 *
	 * @param overlayElement The overlay element being placed.
	 * @param coords Where it goes, in viewport coordinates.
	 * @param position The candidate that produced those coordinates.
	 */
	private _applyPosition(overlayElement: HTMLElement, coords: { x: number; y: number }, position: ConnectionPosition): void {
		const side = `${position.overlayY}:${position.overlayX}`;
		const previousSide = this._appliedSide;
		const flipped = previousSide !== null && previousSide !== side;

		this._appliedSide = side;
		overlayElement.dataset['hubOverlaySide'] = side;

		if (flipped) {
			this._animateFlip(overlayElement);
		}

		if (previousSide !== side) {
			this._positionChange?.(position);
		}

		overlayElement.style.left = `${coords.x}px`;
		overlayElement.style.top = `${coords.y}px`;
	}

	/**
	 * Arms a one-off transition so the crossing is visible, then takes it away again.
	 *
	 * Cleared on a timer rather than on `transitionend`: the event does not fire when the two
	 * positions happen to coincide, and a transition left armed would slow every scroll that
	 * followed.
	 *
	 * @param overlayElement The overlay element about to cross to the other side.
	 */
	private _animateFlip(overlayElement: HTMLElement): void {
		const view = overlayElement.ownerDocument?.defaultView ?? null;

		if (!view || view.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		const duration =
			view.getComputedStyle(overlayElement).getPropertyValue('--hub-overlay-flip-duration').trim() || '140ms';

		if (duration === '0s' || duration === '0ms') {
			return;
		}

		overlayElement.style.transition = `top ${duration} ease-out, left ${duration} ease-out`;

		view.clearTimeout(this._flipTimer);
		this._flipTimer = view.setTimeout(() => (overlayElement.style.transition = ''), Number.parseFloat(duration) * 4);
	}
}
