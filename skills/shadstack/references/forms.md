# Forms with shadstack

`shadstack/form` binds kit controls to **react-hook-form**. Validation (zod, valibot, yup…) and
submit logic stay in the app.

## Full example

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "shadstack";
import {
	Form,
	FormActions,
	FormControlField,
	FormField,
	FormSubmit
} from "shadstack/form";

const schema = z.object({
	name: z.string().min(2, "At least 2 characters"),
	email: z.email("Enter a valid email"),
	age: z.number({ error: "Required" }).int().min(18),
	role: z.string().min(1, "Choose a role"),
	plan: z.enum(["free", "pro"]),
	newsletter: z.boolean(),
	terms: z.boolean().refine(Boolean, "Accept the terms")
});

type Values = z.infer<typeof schema>;

export function ProfileForm({ onSave }: { onSave: (values: Values) => Promise<void> }) {
	const form = useForm<Values>({
		resolver: zodResolver(schema),
		defaultValues: { plan: "free", newsletter: true, terms: false }
	});

	return (
		<Form form={form} onSubmit={onSave}>
			<FormField name="name" label="Name" required />
			<FormField name="email" label="Email" type="email" autoComplete="email" />
			<FormField name="age" fieldType="number" label="Age" />
			<FormField
				name="role"
				fieldType="select"
				label="Role"
				options={[{ value: "dev", label: "Developer" }]}
			/>
			<FormField
				name="plan"
				fieldType="radio"
				label="Plan"
				options={[
					{ value: "free", label: "Free" },
					{ value: "pro", label: "Pro" }
				]}
			/>
			<FormField name="newsletter" fieldType="switch" label="Product updates" />
			<FormField name="terms" fieldType="checkbox" label="I accept the terms" />
			<FormActions>
				<Button type="button" variant="outline" onClick={() => form.reset()}>
					Cancel
				</Button>
				<FormSubmit>Save</FormSubmit>
			</FormActions>
		</Form>
	);
}
```

## Field types (`fieldType`)

| `fieldType`      | Value in the form                                        | Extra props                                                                                |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `text` (default) | `string`                                                 | `type`: text, email, tel, url, search + native input props                                 |
| `number`         | `number \| undefined` (empty → `undefined`, never `NaN`) | `min`, `max`, `step`, `format` (`Intl.NumberFormatOptions`), `showSteppers`, `placeholder` |
| `password`       | `string`                                                 | native input props                                                                         |
| `textarea`       | `string`                                                 | native textarea props                                                                      |
| `select`         | `string`                                                 | `options`, `placeholder`                                                                   |
| `radio`          | `string`                                                 | `options`, `layout` (`responsive` \| `vertical`)                                           |
| `checkbox`       | `boolean`                                                | label is rendered next to the box                                                          |
| `switch`         | `boolean`                                                | label on the left, switch on the right                                                     |

Common props: `name`, `control` (optional inside `<Form>`), `label`, `description`, `required`
(asterisk only), `labelAside`, `orientation`, `disabled`, `className`.

## Custom controls

Use `FormControlField` — same label, error and layout, your control in `render`.
Spread `a11y` onto the control so the label and the error message are linked:

```tsx
<FormControlField
	name="date"
	label="Start date"
	render={({ field, a11y }) => (
		<MyDatePicker
			{...a11y}
			value={field.value}
			onChange={field.onChange}
			onBlur={field.onBlur}
		/>
	)}
/>
```

## Layout

- `Form` is a container: fields switch from "label above" to "label on the left" when the form is
  at least `@xl` (36rem) wide; `orientation="vertical"` keeps labels above.
- `FormActions` stacks buttons full width in a narrow form; put the primary button **last**
  (it ends up on top on mobile and on the right on desktop).
- `FormSubmit` shows a spinner while `onSubmit` runs — no manual loading state.
- Without `<Form>` (e.g. a field inside a dialog of another form) pass `control={form.control}`.
