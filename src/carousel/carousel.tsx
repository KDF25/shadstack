import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
	type ComponentProps,
	type KeyboardEvent,
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState
} from "react";

import { Button, type ButtonProps } from "../components/button";
import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

export type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
export type CarouselOptions = UseCarouselParameters[0];
export type CarouselPlugin = UseCarouselParameters[1];

type CarouselOwnProps = {
	/** Embla options (`loop`, `align`, …) */
	opts?: CarouselOptions;
	plugins?: CarouselPlugin;
	orientation?: "horizontal" | "vertical";
	/** Receives the Embla API: current slide, events, programmatic scroll */
	setApi?: (api: CarouselApi) => void;
};

export type CarouselProps = ComponentProps<"div"> & CarouselOwnProps;

type CarouselContextValue = {
	carouselRef: UseEmblaCarouselType[0];
	api: CarouselApi;
	orientation: "horizontal" | "vertical";
	scrollPrev: () => void;
	scrollNext: () => void;
	canScrollPrev: boolean;
	canScrollNext: boolean;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

/** Carousel state. Must be used inside `Carousel`. */
export function useCarousel(): CarouselContextValue {
	const context = useContext(CarouselContext);
	if (!context) {
		throw new Error("[shadstack] useCarousel must be used within a <Carousel />.");
	}
	return context;
}

/**
 * Slider with swipe, arrow keys and prev/next buttons.
 * @example
 * <Carousel opts={{ loop: true }}>
 *   <CarouselContent>
 *     <CarouselItem>…</CarouselItem>
 *   </CarouselContent>
 *   <CarouselPrevious />
 *   <CarouselNext />
 * </Carousel>
 */
export function Carousel({
	orientation = "horizontal",
	opts,
	setApi,
	plugins,
	className,
	children,
	...props
}: CarouselProps) {
	const [carouselRef, api] = useEmblaCarousel(
		{ ...opts, axis: orientation === "horizontal" ? "x" : "y" },
		plugins
	);
	const [canScrollPrev, setCanScrollPrev] = useState(false);
	const [canScrollNext, setCanScrollNext] = useState(false);

	const onSelect = useCallback((emblaApi: CarouselApi) => {
		if (!emblaApi) return;
		setCanScrollPrev(emblaApi.canScrollPrev());
		setCanScrollNext(emblaApi.canScrollNext());
	}, []);

	const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
	const scrollNext = useCallback(() => api?.scrollNext(), [api]);

	const handleKeyDown = useCallback(
		(event: KeyboardEvent<HTMLDivElement>) => {
			if (event.key === "ArrowLeft") {
				event.preventDefault();
				scrollPrev();
			} else if (event.key === "ArrowRight") {
				event.preventDefault();
				scrollNext();
			}
		},
		[scrollPrev, scrollNext]
	);

	useEffect(() => {
		if (api && setApi) setApi(api);
	}, [api, setApi]);

	useEffect(() => {
		if (!api) return;
		onSelect(api);
		api.on("reInit", onSelect);
		api.on("select", onSelect);
		return () => {
			api.off("reInit", onSelect);
			api.off("select", onSelect);
		};
	}, [api, onSelect]);

	return (
		<CarouselContext.Provider
			value={{
				carouselRef,
				api,
				orientation,
				scrollPrev,
				scrollNext,
				canScrollPrev,
				canScrollNext
			}}
		>
			<div
				onKeyDownCapture={handleKeyDown}
				className={cn("relative", className)}
				role="region"
				aria-roledescription="carousel"
				data-slot="carousel"
				{...props}
			>
				{children}
			</div>
		</CarouselContext.Provider>
	);
}

export type CarouselContentProps = ComponentProps<"div"> & {
	/** Classes of the clipping viewport around the track (e.g. `h-full`) */
	viewportClassName?: string;
};

/** Slide track. `className` goes to the track, `viewportClassName` — to its viewport. */
export function CarouselContent({
	className,
	viewportClassName,
	...props
}: CarouselContentProps) {
	const { carouselRef, orientation } = useCarousel();

	return (
		<div
			ref={carouselRef}
			className={cn("overflow-hidden", viewportClassName)}
			data-slot="carousel-content"
		>
			<div
				className={cn(
					"flex",
					orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
					className
				)}
				{...props}
			/>
		</div>
	);
}

export function CarouselItem({ className, ...props }: ComponentProps<"div">) {
	const { orientation } = useCarousel();

	return (
		<div
			role="group"
			aria-roledescription="slide"
			data-slot="carousel-item"
			className={cn(
				"min-w-0 shrink-0 grow-0 basis-full",
				orientation === "horizontal" ? "pl-4" : "pt-4",
				className
			)}
			{...props}
		/>
	);
}

export function CarouselPrevious({
	className,
	variant = "outline",
	size = "icon",
	...props
}: ButtonProps) {
	const { orientation, scrollPrev, canScrollPrev } = useCarousel();
	const messages = useUIMessages();

	return (
		<Button
			data-slot="carousel-previous"
			variant={variant}
			size={size}
			className={cn(
				"absolute size-8 rounded-full",
				orientation === "horizontal"
					? "top-1/2 -left-12 -translate-y-1/2"
					: "-top-12 left-1/2 -translate-x-1/2 rotate-90",
				className
			)}
			disabled={!canScrollPrev}
			onClick={scrollPrev}
			{...props}
		>
			<ArrowLeft />
			<span className="sr-only">{messages.previousSlide}</span>
		</Button>
	);
}

export function CarouselNext({
	className,
	variant = "outline",
	size = "icon",
	...props
}: ButtonProps) {
	const { orientation, scrollNext, canScrollNext } = useCarousel();
	const messages = useUIMessages();

	return (
		<Button
			data-slot="carousel-next"
			variant={variant}
			size={size}
			className={cn(
				"absolute size-8 rounded-full",
				orientation === "horizontal"
					? "top-1/2 -right-12 -translate-y-1/2"
					: "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
				className
			)}
			disabled={!canScrollNext}
			onClick={scrollNext}
			{...props}
		>
			<ArrowRight />
			<span className="sr-only">{messages.nextSlide}</span>
		</Button>
	);
}
