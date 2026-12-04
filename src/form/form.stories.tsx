import { zodResolver } from "@hookform/resolvers/zod";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "../components/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from "../components/card";
import { Input } from "../components/input";
import { Form, FormActions, FormSubmit } from "./form";
import { FormControlField, FormField } from "./form-field";

const schema = z.object({
	name: z.string().min(2, "At least 2 characters"),
	email: z.email("Enter a valid email"),
	password: z.string().min(8, "At least 8 characters"),
	age: z.number({ error: "Required" }).int().min(18, "Must be 18 or older"),
	role: z.string({ error: "Choose a role" }).min(1, "Choose a role"),
	plan: z.enum(["free", "pro", "team"]),
	bio: z.string().max(160, "Up to 160 characters").optional(),
	newsletter: z.boolean(),
	terms: z.boolean().refine(Boolean, "You must accept the terms"),
	website: z.string().optional()
});

type Values = z.infer<typeof schema>;

function SignupForm() {
	const form = useForm<Values>({
		resolver: zodResolver(schema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			role: "",
			plan: "free",
			bio: "",
			website: "",
			newsletter: true,
			terms: false
		}
	});

	const bio = form.watch("bio") ?? "";

	return (
		<Form
			form={form}
			onSubmit={async (values) => {
				await new Promise((resolve) => setTimeout(resolve, 1200));
				console.log(values);
			}}
		>
			<FormField name="name" label="Full name" required autoComplete="name" />
			<FormField name="email" label="Email" type="email" required autoComplete="email" />
			<FormField name="password" fieldType="password" label="Password" required />
			<FormField
				name="age"
				fieldType="number"
				label="Age"
				description="You must be 18+."
			/>
			<FormField
				name="role"
				fieldType="select"
				label="Role"
				options={[
					{ value: "dev", label: "Developer" },
					{ value: "design", label: "Designer" },
					{ value: "pm", label: "Product manager" }
				]}
			/>
			<FormField
				name="plan"
				fieldType="radio"
				label="Plan"
				options={[
					{ value: "free", label: "Free", description: "For personal use" },
					{ value: "pro", label: "Pro", description: "For professionals" },
					{ value: "team", label: "Team", description: "For small teams" }
				]}
			/>
			<FormField
				name="bio"
				fieldType="textarea"
				label="Bio"
				labelAside={`${bio.length}/160`}
				placeholder="A few words about you"
			/>
			<FormControlField
				name="website"
				label="Website"
				description="Custom control via render — same label, error and layout."
				render={({ field, a11y }) => (
					<div className="flex">
						<span className="inline-flex items-center rounded-l-md border border-r-0 bg-muted px-3 text-sm text-muted-foreground">
							https://
						</span>
						<Input
							{...a11y}
							{...field}
							className="rounded-l-none"
							placeholder="example.com"
						/>
					</div>
				)}
			/>
			<FormField
				name="newsletter"
				fieldType="switch"
				label="Send me product updates"
				description="About once a month."
			/>
			<FormField
				name="terms"
				fieldType="checkbox"
				label="I accept the terms of service"
			/>
			<FormActions>
				<Button type="button" variant="outline" onClick={() => form.reset()}>
					Reset
				</Button>
				<FormSubmit>Create account</FormSubmit>
			</FormActions>
		</Form>
	);
}

const meta = {
	title: "Forms/Form",
	component: FormField,
	parameters: { layout: "padded" }
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A complete form: zod validation, every field type, a custom control, submit with loading.
 * Press "Create account" with empty fields to see errors. Switch the viewport to Mobile.
 */
export const Signup: Story = {
	args: { name: "name" },
	render: () => (
		<Card className="mx-auto max-w-3xl">
			<CardHeader>
				<CardTitle>Create your account</CardTitle>
				<CardDescription>
					Labels move to the left when the card is wide enough.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<SignupForm />
			</CardContent>
		</Card>
	)
};

/** The same form in a narrow column: labels above controls, stacked buttons. */
export const NarrowContainer: Story = {
	args: { name: "name" },
	render: () => (
		<div className="max-w-sm">
			<SignupForm />
		</div>
	)
};
