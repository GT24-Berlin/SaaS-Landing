CREATE TABLE `bookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`product` enum('partner','voice') NOT NULL,
	`plan` varchar(32) NOT NULL,
	`partnerType` enum('gutachter','anwalt','werkstatt','sonstige') NOT NULL,
	`companyName` varchar(200),
	`contactName` varchar(200) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(64),
	`region` varchar(120),
	`message` text,
	`status` enum('pending','checkout_started','paid','failed','canceled') NOT NULL DEFAULT 'pending',
	`stripeCustomerId` varchar(64),
	`stripeSessionId` varchar(128),
	`stripeSubscriptionId` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookings_id` PRIMARY KEY(`id`)
);
