import type { ComponentProps, ReactNode } from "react";
import {
	type FieldValues,
	FormProvider,
	type SubmitErrorHandler,
	type SubmitHandler,
	type UseFormReturn,
	useFormContext,
	useFormState
} from "react-hook-form";

import { ActionButton, type ActionButtonProps } from "../components/action-button";
import { cn } from "../lib/cn";

export type FormProps<TFieldValues extends FieldValues> = Omit<
	ComponentProps<"form">,
	"onSubmit" | "onInvalid"
> & {
	/** The result of `useForm()` */
	form: UseFormReturn<TFieldValues>;
	onSubmit: SubmitHandler<TFieldValues>;
	/** Called when validation fails */
	onInvalid?: SubmitErrorHandler<TFieldValues>;
	children: ReactNode;
};

/**
 * react-hook-form form: `FormProvider` + `<form>` with `handleSubmit` and `noValidate`.
 * Fields inside (`FormField`, `FormControlField`) take `control` from context.
 */
export function Form<TFieldValues extends FieldValues>({
	form,
	onSubmit,
	onInvalid,
	className,
	children,
	...props
}: FormProps<TFieldValues>) {
	return (
		<FormProvider {...form}>
			<form
				noValidate
				data-slot="form"
				onSubmit={form.handleSubmit(onSubmit, onInvalid)}
				className={cn("@container/form flex flex-col gap-6", className)}
				{...props}
			>
				{children}
			</form>
		</FormProvider>
	);
}

/** Submit `ActionButton`: animated loading state while `onSubmit` is running (sync or async). */
export function FormSubmit({ loading, ...props }: Omit<ActionButtonProps, "type">) {
	const { control } = useFormContext();
	const { isSubmitting } = useFormState({ control });

	return <ActionButton type="submit" loading={loading ?? isSubmitting} {...props} />;
}

/**
 * Form buttons. Stacked full width in a narrow form (the first one in markup ends up at the bottom,
 * so put the primary button last); in a row on the right from `@md` form width.
 */
export function FormActions({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="form-actions"
			className={cn(
				"flex flex-col-reverse gap-2 @md/form:flex-row @md/form:items-center @md/form:justify-end",
				className
			)}
			{...props}
		/>
	);
}
