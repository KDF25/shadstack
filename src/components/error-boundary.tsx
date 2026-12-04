import { Component, type ComponentType, type ErrorInfo, type ReactNode } from "react";

import { useUIMessages } from "../provider/ui-provider";
import { Button } from "./button";
import { ErrorState } from "./states";

export type ErrorBoundaryFallbackProps = { error: Error; reset: () => void };

export type ErrorBoundaryProps = {
	children?: ReactNode;
	/** Element or render function; default — ErrorState with a retry button */
	fallback?: ReactNode | ((props: ErrorBoundaryFallbackProps) => ReactNode);
	onError?: (error: Error, info: ErrorInfo) => void;
	/** Any change resets the boundary (e.g. route path) */
	resetKeys?: unknown[];
	/** Show the error message and stack in the default fallback */
	showDetails?: boolean;
};

type State = { error: Error | null };

function DefaultFallback({
	error,
	reset,
	showDetails
}: ErrorBoundaryFallbackProps & { showDetails?: boolean }) {
	const messages = useUIMessages();
	return (
		<ErrorState
			title={messages.renderError}
			description={
				<>
					{messages.renderErrorDescription}
					{showDetails ? (
						<pre className="mt-3 max-h-32 overflow-auto rounded border bg-background p-2 text-start font-mono text-[10px] opacity-70">
							{error.message}
							{"\n"}
							{error.stack}
						</pre>
					) : null}
				</>
			}
			action={
				<Button type="button" variant="outline" size="sm" onClick={reset}>
					{messages.tryAgain}
				</Button>
			}
		/>
	);
}

/** Catches render errors below it and shows a fallback instead of a blank page. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
	state: State = { error: null };

	static getDerivedStateFromError(error: Error): State {
		return { error };
	}

	componentDidCatch(error: Error, info: ErrorInfo) {
		this.props.onError?.(error, info);
	}

	componentDidUpdate(previous: ErrorBoundaryProps) {
		const { resetKeys } = this.props;
		if (
			this.state.error &&
			resetKeys &&
			previous.resetKeys &&
			resetKeys.some((key, index) => !Object.is(key, previous.resetKeys![index]))
		) {
			this.reset();
		}
	}

	reset = () => this.setState({ error: null });

	render() {
		const { error } = this.state;
		if (!error) return this.props.children;
		const { fallback, showDetails } = this.props;
		if (typeof fallback === "function") return fallback({ error, reset: this.reset });
		return (
			fallback ?? (
				<DefaultFallback error={error} reset={this.reset} showDetails={showDetails} />
			)
		);
	}
}

/** Wraps a component in an ErrorBoundary. */
export function withErrorBoundary<P extends object>(
	Wrapped: ComponentType<P>,
	boundary?: Omit<ErrorBoundaryProps, "children">
) {
	function WithErrorBoundary(props: P) {
		return (
			<ErrorBoundary {...boundary}>
				<Wrapped {...props} />
			</ErrorBoundary>
		);
	}
	WithErrorBoundary.displayName = `withErrorBoundary(${Wrapped.displayName ?? Wrapped.name ?? "Component"})`;
	return WithErrorBoundary;
}
