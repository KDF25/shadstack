import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";

import {
	Button,
	ChatEmpty,
	ChatHeader,
	ChatInput,
	ChatLayout,
	ChatList,
	ChatListItem,
	ChatMessage,
	ChatMessageFile,
	ChatMessageList,
	ChatTabs,
	ChatTrigger,
	ChatWindow,
	NotificationBell,
	NotificationItem,
	NotificationList
} from "..";

const meta = {
	title: "Patterns/Chat & notifications",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const chats = [
	{ id: "1", title: "Anna Silva", last: "See you tomorrow!", time: "14:02", unread: 2 },
	{
		id: "2",
		title: "Support team",
		last: "Your ticket was updated",
		time: "11:40",
		unread: 0
	},
	{ id: "3", title: "Marco Rossi", last: "Thanks a lot", time: "Mon", unread: 0 }
];

export const Chat: Story = {
	render: function Render() {
		const [selected, setSelected] = useState<string | null>(null);
		const [tab, setTab] = useState<"all" | "unread">("all");
		const [draft, setDraft] = useState("");
		const [messages, setMessages] = useState([
			{ id: 1, own: false, text: "Hi! Is the order ready?" },
			{ id: 2, own: true, text: "Yes, it ships today." }
		]);
		const chat = chats.find((item) => item.id === selected);
		return (
			<div className="flex h-[32rem] flex-col rounded-xl border p-3">
				<ChatLayout
					isWindowActive={Boolean(selected)}
					list={
						<ChatList
							header={
								<ChatTabs
									value={tab}
									onChange={setTab}
									tabs={[
										{ value: "all", label: "All", count: 0 },
										{ value: "unread", label: "Unread", count: 2 }
									]}
								/>
							}
						>
							{chats.map((item) => (
								<ChatListItem
									key={item.id}
									title={item.title}
									lastMessage={item.last}
									time={item.time}
									unreadCount={item.unread}
									isSelected={item.id === selected}
									onSelect={() => setSelected(item.id)}
								/>
							))}
						</ChatList>
					}
					window={
						chat ? (
							<ChatWindow
								header={
									<ChatHeader
										title={chat.title}
										subtitle="online"
										backAction={
											<Button
												variant="ghost"
												size="icon"
												className="md:hidden"
												aria-label="Back"
												onClick={() => setSelected(null)}
											>
												<ArrowLeftIcon />
											</Button>
										}
									/>
								}
								input={
									<ChatInput
										value={draft}
										onChange={setDraft}
										onAttach={() => undefined}
										onSend={() => {
											setMessages((prev) => [
												...prev,
												{ id: prev.length + 1, own: true, text: draft }
											]);
											setDraft("");
										}}
									/>
								}
							>
								<ChatMessageList scrollKey={messages.length}>
									{messages.map((message) => (
										<ChatMessage
											key={message.id}
											isOwn={message.own}
											time={`14:0${message.id}`}
											status={message.own ? "read" : undefined}
										>
											{message.text}
										</ChatMessage>
									))}
									<ChatMessage isOwn={false} time="14:05">
										<ChatMessageFile kind="file" name="invoice.pdf" url="#" />
									</ChatMessage>
								</ChatMessageList>
							</ChatWindow>
						) : (
							<ChatEmpty />
						)
					}
				/>
			</div>
		);
	}
};

export const Notifications: Story = {
	render: () => (
		<div className="flex max-w-md flex-col gap-4">
			<div className="flex gap-2">
				<NotificationBell hasUnread />
				<NotificationBell count={12} />
				<ChatTrigger hasUnread />
			</div>
			<NotificationList>
				<NotificationItem
					title="Payment received"
					text="Order #1042 was paid. The funds will be available in 2 days."
					date="2m"
					isUnread
				/>
				<NotificationItem
					title="New review"
					text="A customer left a 5-star review."
					date="1h"
				/>
			</NotificationList>
		</div>
	)
};
