import { type ComponentProps, type ReactNode, useId } from "react";
import {
	type Control,
	type ControllerFieldState,
	type ControllerRenderProps,
	type FieldPath,
	type FieldValues,
	useController,
	useFormContext
} from "react-hook-form";

import { AsyncSelect, type AsyncSelectProps } from "../components/async-select";
import { Autocomplete, type AutocompleteProps } from "../components/autocomplete";
import { Checkbox } from "../components/checkbox";
import { CheckboxGroup, type CheckboxGroupProps } from "../components/checkbox-group";
import { LocationSelect, type LocationSelectProps } from "../components/location-select";
import { MultiSelect, type MultiSelectProps } from "../components/multi-select";
import { RangeInput, type RangeInputProps } from "../components/range-input";
import { Rating, type RatingProps } from "../components/rating";
import { TagInput, type TagInputProps } from "../components/tag-input";
import { Slider } from "../components/slider";
import { UnitInput, type UnitInputProps } from "../components/unit-input";
import {
	Field,
	type FieldMessageLayout,
	type FieldOrientation
} from "../components/field";
import { Input } from "../components/input";
import { NumberInput } from "../components/number-input";
import { Label } from "../components/label";
import { PasswordInput } from "../components/password-input";
import { RadioGroup, RadioGroupItem } from "../components/radio-group";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from "../components/select";
import { Switch } from "../components/switch";
import { Textarea } from "../components/textarea";
import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

export type FormFieldOption = {
	value: string;
	label: ReactNode;
	description?: ReactNode;
	disabled?: boolean;
};

type BaseFieldProps<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>
> = {
	/** Field path in the form values, typed from `control` */
	name: TName;
	/** `control` from `useForm()`. Optional inside `<Form>` — taken from context */
	control?: Control<TFieldValues>;
	/** Field label. For `checkbox` and `switch` it is rendered next to the control */
	label?: ReactNode;
	/**
	 * The label stays for screen readers but is not shown: filters and toolbars.
	 * `checkbox` and `switch` keep their label next to the control
	 */
	labelHidden?: boolean;
	/** Hint below the control. Replaced by the validation error when there is one */
	description?: ReactNode;
	/** Adds an asterisk to the label. Validation itself belongs to your schema */
	required?: boolean;
	/** Content to the right of the label: character counter, link */
	labelAside?: ReactNode;
	/** Label and control layout. Default `responsive` — see `Field` */
	orientation?: FieldOrientation;
	/** Hint/error placement. Default `inline`; `reserved` keeps a line for it — see `Field` */
	messageLayout?: FieldMessageLayout;
	/** Disables the control (passed to react-hook-form as well) */
	disabled?: boolean;
	/** Classes of the field wrapper */
	className?: string;
	/** Error shown when the field itself is valid — e.g. a server error for this field */
	error?: ReactNode;
	/**
	 * Turns a validation message into what is shown — e.g. `(key) => t(key)` when schema messages
	 * are translation keys
	 */
	formatError?: (message: string) => ReactNode;
	/** Initial value registered with react-hook-form when the form has none for this name */
	defaultValue?: unknown;
};

type NativeInputProps = Omit<
	ComponentProps<"input">,
	| "name"
	| "value"
	| "defaultValue"
	| "onChange"
	| "onBlur"
	| "type"
	| "disabled"
	| "required"
	| "id"
>;

export type TextFieldProps = NativeInputProps & {
	/** Control type. Default `text` */
	fieldType?: "text";
	/** Native input type for text fields */
	type?: "text" | "email" | "tel" | "url" | "search";
};
export type NumberFieldProps = {
	fieldType: "number";
	placeholder?: string;
	min?: number;
	max?: number;
	step?: number;
	/** `Intl.NumberFormatOptions` for display: currency, percent, grouping */
	format?: Intl.NumberFormatOptions;
	/** Show − / + buttons. Default `true` */
	showSteppers?: boolean;
};
export type PasswordFieldProps = NativeInputProps & { fieldType: "password" };
export type TextareaFieldProps = Omit<
	ComponentProps<"textarea">,
	| "name"
	| "value"
	| "defaultValue"
	| "onChange"
	| "onBlur"
	| "disabled"
	| "required"
	| "id"
> & { fieldType: "textarea" };
export type SelectFieldProps = {
	fieldType: "select";
	/** Options for `select` and `radio` */
	options: FormFieldOption[];
	/** Placeholder of the select. Defaults to `messages.selectPlaceholder` */
	placeholder?: string;
};
export type CheckboxFieldProps = { fieldType: "checkbox" };
export type SwitchFieldProps = { fieldType: "switch" };
export type RadioFieldProps = {
	fieldType: "radio";
	options: FormFieldOption[];
	/** `responsive` (default) — stacked in a narrow field, in a row in a wide one; `vertical` — always stacked */
	layout?: "responsive" | "vertical";
};

type OmitControlled<T> = Omit<
	T,
	| "value"
	| "onChange"
	| "disabled"
	| "id"
	| "name"
	| "aria-invalid"
	| "aria-describedby"
	| "className"
>;

/** Value: `string` (option value) */
export type AutocompleteFieldProps = OmitControlled<AutocompleteProps> & {
	fieldType: "autocomplete";
};
/** Value: `string`; search and pages come from your query */
export type AsyncSelectFieldProps = OmitControlled<AsyncSelectProps> & {
	fieldType: "asyncSelect";
};
/** Value: `MultiSelectOption[]` */
export type MultiSelectFieldProps = OmitControlled<MultiSelectProps> & {
	fieldType: "multiselect";
};
/** Value: `LocationValue | null` */
export type LocationFieldProps = OmitControlled<LocationSelectProps> & {
	fieldType: "location";
};
/** Value: `string[]` */
export type CheckboxGroupFieldProps = OmitControlled<CheckboxGroupProps> & {
	fieldType: "checkboxGroup";
};
/** Value: `number` */
export type RatingFieldProps = OmitControlled<RatingProps> & { fieldType: "rating" };
/** Value: `number` (one thumb) or `number[]` (range) */
export type SliderFieldProps = {
	fieldType: "slider";
	min?: number;
	max?: number;
	step?: number;
};
/** Value: `{ from?: number; to?: number }` */
export type RangeFieldProps = OmitControlled<RangeInputProps> & { fieldType: "range" };
/** Value: `string[]` */
export type TagsFieldProps = OmitControlled<TagInputProps> & { fieldType: "tags" };
/** Value: `{ value?: number; unit: string }` */
export type UnitFieldProps = OmitControlled<UnitInputProps> & { fieldType: "unit" };

export type FormFieldVariantProps =
	| TextFieldProps
	| NumberFieldProps
	| PasswordFieldProps
	| TextareaFieldProps
	| SelectFieldProps
	| CheckboxFieldProps
	| SwitchFieldProps
	| RadioFieldProps
	| AutocompleteFieldProps
	| AsyncSelectFieldProps
	| MultiSelectFieldProps
	| LocationFieldProps
	| CheckboxGroupFieldProps
	| RatingFieldProps
	| SliderFieldProps
	| RangeFieldProps
	| UnitFieldProps
	| TagsFieldProps;

export type FormFieldProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = BaseFieldProps<TFieldValues, TName> & FormFieldVariantProps;

type ControlA11yProps = {
	id: string;
	"aria-invalid": boolean;
	"aria-describedby": string | undefined;
};

function useResolvedControl<TFieldValues extends FieldValues>(
	control: Control<TFieldValues> | undefined
): Control<TFieldValues> {
	const context = useFormContext<TFieldValues>();
	const resolved = control ?? context?.control;
	if (!resolved) {
		throw new Error(
			"[shadstack] FormField: pass `control` or render the field inside <Form>."
		);
	}
	return resolved;
}

/** Validation message (formatted) wins over the external error */
function resolveError(
	message: string | undefined,
	formatError: ((message: string) => ReactNode) | undefined,
	external: ReactNode
): ReactNode {
	if (message) return formatError ? formatError(message) : message;
	return external || undefined;
}

/** Strips wrapper props, leaving the props of the control itself. */
function omitBase<T extends BaseFieldProps<FieldValues, string> & { fieldType?: string }>(
	props: T
) {
	const {
		name: _name,
		control: _control,
		label: _label,
		description: _description,
		required: _required,
		labelAside: _labelAside,
		orientation: _orientation,
		disabled: _disabled,
		className: _className,
		fieldType: _fieldType,
		error: _error,
		formatError: _formatError,
		messageLayout: _messageLayout,
		defaultValue: _defaultValue,
		...rest
	} = props;
	return rest;
}

function renderControl(
	props: FormFieldProps,
	field: ControllerRenderProps<FieldValues, string>,
	fieldState: ControllerFieldState,
	a11y: ControlA11yProps,
	selectPlaceholder: string
): ReactNode {
	const disabled = props.disabled || field.disabled;

	switch (props.fieldType) {
		case "number": {
			const { placeholder, min, max, step } = omitBase(props);
			return (
				<NumberInput
					id={a11y.id}
					aria-invalid={a11y["aria-invalid"]}
					aria-describedby={a11y["aria-describedby"]}
					inputRef={field.ref}
					name={field.name}
					disabled={disabled}
					placeholder={placeholder}
					min={min}
					max={max}
					step={step}
					format={props.format}
					showSteppers={props.showSteppers}
					value={typeof field.value === "number" ? field.value : null}
					onValueChange={(value) => field.onChange(value ?? undefined)}
					onBlur={field.onBlur}
				/>
			);
		}
		case "password":
			return (
				<PasswordInput
					{...omitBase(props)}
					{...a11y}
					ref={field.ref}
					name={field.name}
					disabled={disabled}
					value={field.value ?? ""}
					onBlur={field.onBlur}
					onChange={field.onChange}
				/>
			);
		case "textarea":
			return (
				<Textarea
					{...omitBase(props)}
					{...a11y}
					ref={field.ref}
					name={field.name}
					disabled={disabled}
					value={field.value ?? ""}
					onBlur={field.onBlur}
					onChange={field.onChange}
				/>
			);
		case "select":
			return (
				<Select
					name={field.name}
					disabled={disabled}
					items={props.options}
					value={field.value ?? null}
					onValueChange={(value) => field.onChange(value ?? undefined)}
					onOpenChange={(open) => {
						if (!open) field.onBlur();
					}}
				>
					<SelectTrigger ref={field.ref} {...a11y}>
						<SelectValue placeholder={props.placeholder ?? selectPlaceholder} />
					</SelectTrigger>
					<SelectContent>
						{props.options.map((option) => (
							<SelectItem
								key={option.value}
								value={option.value}
								disabled={option.disabled}
							>
								{option.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			);
		case "checkbox":
			return (
				<div className="flex items-start gap-3">
					<Checkbox
						ref={field.ref}
						{...a11y}
						name={field.name}
						disabled={disabled}
						checked={Boolean(field.value)}
						onCheckedChange={(checked) => field.onChange(checked)}
						onBlur={field.onBlur}
						className="mt-0.5"
					/>
					{props.label ? (
						<Label htmlFor={a11y.id} className="font-normal leading-snug">
							{props.label}
							{props.required ? (
								<span aria-hidden className="text-destructive">
									*
								</span>
							) : null}
						</Label>
					) : null}
				</div>
			);
		case "switch":
			return (
				<div className="flex items-center justify-between gap-4">
					{props.label ? (
						<Label htmlFor={a11y.id} className="font-normal leading-snug">
							{props.label}
						</Label>
					) : null}
					<Switch
						ref={field.ref}
						{...a11y}
						name={field.name}
						disabled={disabled}
						checked={Boolean(field.value)}
						onCheckedChange={(checked) => field.onChange(checked)}
						onBlur={field.onBlur}
					/>
				</div>
			);
		case "radio":
			return (
				<RadioGroup
					ref={field.ref}
					aria-invalid={a11y["aria-invalid"]}
					aria-describedby={a11y["aria-describedby"]}
					name={field.name}
					disabled={disabled}
					value={field.value ?? null}
					onValueChange={(value) => field.onChange(value)}
					className={cn(
						"flex flex-col gap-3",
						props.layout !== "vertical" &&
							"@md/field:flex-row @md/field:flex-wrap @md/field:gap-x-6"
					)}
				>
					{props.options.map((option) => (
						<Label
							key={option.value}
							className="items-start gap-3 font-normal leading-snug"
						>
							<RadioGroupItem
								value={option.value}
								disabled={option.disabled}
								aria-invalid={fieldState.invalid}
								className="mt-0.5"
							/>
							<span className="flex flex-col gap-1">
								{option.label}
								{option.description ? (
									<span className="text-sm text-muted-foreground">
										{option.description}
									</span>
								) : null}
							</span>
						</Label>
					))}
				</RadioGroup>
			);
		case "autocomplete": {
			const rest = omitBase(props);
			return (
				<Autocomplete
					{...rest}
					{...a11y}
					name={field.name}
					disabled={disabled}
					value={field.value ?? ""}
					onChange={field.onChange}
				/>
			);
		}
		case "asyncSelect": {
			const rest = omitBase(props);
			return (
				<AsyncSelect
					{...rest}
					{...a11y}
					name={field.name}
					disabled={disabled}
					value={field.value ?? ""}
					onChange={field.onChange}
				/>
			);
		}
		case "multiselect": {
			const rest = omitBase(props);
			return (
				<MultiSelect
					{...rest}
					{...a11y}
					name={field.name}
					disabled={disabled}
					value={field.value ?? []}
					onChange={field.onChange}
				/>
			);
		}
		case "location": {
			const rest = omitBase(props);
			return (
				<LocationSelect
					{...rest}
					{...a11y}
					name={field.name}
					disabled={disabled}
					value={field.value ?? null}
					onChange={field.onChange}
				/>
			);
		}
		case "checkboxGroup": {
			const rest = omitBase(props);
			return (
				<CheckboxGroup
					{...rest}
					aria-invalid={a11y["aria-invalid"]}
					aria-describedby={a11y["aria-describedby"]}
					disabled={disabled}
					value={field.value ?? []}
					onChange={field.onChange}
				/>
			);
		}
		case "tags": {
			const rest = omitBase(props);
			return (
				<TagInput
					{...rest}
					{...a11y}
					disabled={disabled}
					name={field.name}
					value={field.value ?? []}
					onChange={field.onChange}
					onBlur={field.onBlur}
				/>
			);
		}
		case "rating": {
			const rest = omitBase(props);
			return (
				<Rating
					{...rest}
					{...a11y}
					disabled={disabled}
					value={field.value ?? 0}
					onValueChange={field.onChange}
				/>
			);
		}
		case "slider":
			return (
				<Slider
					id={a11y.id}
					aria-describedby={a11y["aria-describedby"]}
					name={field.name}
					disabled={disabled}
					min={props.min}
					max={props.max}
					step={props.step}
					value={field.value ?? props.min ?? 0}
					onValueChange={(value) => field.onChange(value)}
					onValueCommitted={() => field.onBlur()}
				/>
			);
		case "range": {
			const rest = omitBase(props);
			return (
				<RangeInput
					{...rest}
					{...a11y}
					disabled={disabled}
					value={field.value}
					onChange={field.onChange}
					onBlur={field.onBlur}
				/>
			);
		}
		case "unit": {
			const rest = omitBase(props);
			return (
				<UnitInput
					{...rest}
					{...a11y}
					disabled={disabled}
					value={field.value}
					onChange={field.onChange}
					onBlur={field.onBlur}
				/>
			);
		}
		default: {
			const rest = omitBase(props);
			return (
				<Input
					{...rest}
					{...a11y}
					ref={field.ref}
					name={field.name}
					type={rest.type ?? "text"}
					disabled={disabled}
					value={field.value ?? ""}
					onBlur={field.onBlur}
					onChange={field.onChange}
				/>
			);
		}
	}
}

/**
 * Form field in one component: label, control, hint and error from react-hook-form.
 * The control is picked by `fieldType`: text (default), number, password, textarea, select, checkbox,
 * switch, radio, autocomplete, asyncSelect, multiselect, location, checkboxGroup, rating, slider,
 * range, unit. Heavy controls (date, phone, tags, editor, upload) have ready fields in their entries;
 * any other control goes through `FormControlField`.
 *
 * @example
 * <FormField control={form.control} name="email" label="Email" type="email" />
 * <FormField name="role" fieldType="select" label="Role" options={roles} />
 */
export function FormField<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>(props: FormFieldProps<TFieldValues, TName>) {
	const control = useResolvedControl(props.control);
	const { field, fieldState } = useController({
		control,
		name: props.name,
		disabled: props.disabled,
		...(props.defaultValue !== undefined
			? { defaultValue: props.defaultValue as never }
			: {})
	});
	const messages = useUIMessages();
	const id = useId();
	const controlId = `${id}-control`;
	const messageId = `${id}-message`;
	const error = resolveError(fieldState.error?.message, props.formatError, props.error);
	const hasMessage =
		props.messageLayout !== "none" && Boolean(error ?? props.description);
	const inlineLabel = props.fieldType === "checkbox" || props.fieldType === "switch";

	const a11y: ControlA11yProps = {
		id: controlId,
		"aria-invalid": fieldState.invalid,
		"aria-describedby": hasMessage ? messageId : undefined
	};

	return (
		<Field
			label={inlineLabel ? undefined : props.label}
			labelHidden={props.labelHidden}
			htmlFor={props.fieldType === "radio" ? undefined : controlId}
			description={props.description}
			error={error}
			required={props.required}
			labelAside={props.labelAside}
			orientation={props.orientation}
			messageLayout={props.messageLayout}
			messageId={messageId}
			className={props.className}
		>
			{renderControl(
				props as unknown as FormFieldProps,
				field as unknown as ControllerRenderProps<FieldValues, string>,
				fieldState,
				a11y,
				messages.selectPlaceholder
			)}
		</Field>
	);
}

export type FormControlFieldRenderProps<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>
> = {
	field: ControllerRenderProps<TFieldValues, TName>;
	fieldState: ControllerFieldState;
	/** Spread onto your control: `<MyPicker {...a11y} />` — links the label and the error message */
	a11y: ControlA11yProps;
};

export type FormControlFieldProps<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = BaseFieldProps<TFieldValues, TName> & {
	render: (props: FormControlFieldRenderProps<TFieldValues, TName>) => ReactNode;
};

/**
 * Form field with a custom control: the same wrapper as `FormField` (label, error, layout),
 * while you render the control yourself in `render`.
 *
 * @example
 * <FormControlField name="date" label="Date" render={({ field, a11y }) => (
 *   <MyDatePicker {...a11y} value={field.value} onChange={field.onChange} />
 * )} />
 */
export function FormControlField<
	TFieldValues extends FieldValues = FieldValues,
	TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
	name,
	control,
	label,
	labelHidden,
	description,
	required,
	labelAside,
	orientation,
	messageLayout,
	disabled,
	className,
	error: externalError,
	formatError,
	defaultValue,
	render
}: FormControlFieldProps<TFieldValues, TName>) {
	const resolvedControl = useResolvedControl(control);
	const { field, fieldState } = useController({
		control: resolvedControl,
		name,
		disabled,
		...(defaultValue !== undefined ? { defaultValue: defaultValue as never } : {})
	});
	const id = useId();
	const controlId = `${id}-control`;
	const messageId = `${id}-message`;
	const error = resolveError(fieldState.error?.message, formatError, externalError);

	return (
		<Field
			label={label}
			labelHidden={labelHidden}
			htmlFor={controlId}
			description={description}
			error={error}
			required={required}
			labelAside={labelAside}
			orientation={orientation}
			messageLayout={messageLayout}
			messageId={messageId}
			className={className}
		>
			{render({
				field,
				fieldState,
				a11y: {
					id: controlId,
					"aria-invalid": fieldState.invalid,
					"aria-describedby":
						messageLayout !== "none" && (error || description) ? messageId : undefined
				}
			})}
		</Field>
	);
}
