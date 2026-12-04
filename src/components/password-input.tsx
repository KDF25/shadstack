import { EyeIcon, EyeOffIcon } from "lucide-react";
import { type ComponentProps, useState } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Input } from "./input";

/** Password input with a show/hide toggle. */
export function PasswordInput({
	className,
	...props
}: Omit<ComponentProps<"input">, "type">) {
	const [visible, setVisible] = useState(false);
	const messages = useUIMessages();

	return (
		<div className="relative">
			<Input
				type={visible ? "text" : "password"}
				className={cn("pr-10 pointer-coarse:pr-12", className)}
				{...props}
			/>
			<button
				type="button"
				onClick={() => setVisible((value) => !value)}
				aria-label={visible ? messages.hidePassword : messages.showPassword}
				aria-pressed={visible}
				disabled={props.disabled}
				className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 pointer-coarse:w-12"
			>
				{visible ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
			</button>
		</div>
	);
}
