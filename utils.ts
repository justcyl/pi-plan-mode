/**
 * Pure utility functions for plan mode.
 * Extracted for testability.
 */

// Commands blocked in plan mode.
// Logic: block anything that destroys or overwrites existing files,
// kills processes, or escalates privileges.
// Everything else is allowed — including downloads, installs, mkdir, etc.
const DESTRUCTIVE_PATTERNS = [
	// Delete / destroy existing files
	/\brm\b/i,
	/\brmdir\b/i,
	/\bshred\b/i,
	/\btruncate\b/i,
	/\bdd\b/i,

	// Overwrite redirect (> but not >>)
	/(^|[^<])>(?!>)/,

	// Move (may silently overwrite existing files)
	/\bmv\b/i,

	// Permission / ownership changes on existing files
	/\bchmod\b/i,
	/\bchown\b/i,
	/\bchgrp\b/i,

	// Writes to files (tee without -a overwrites)
	/\btee\b/i,

	// Process termination
	/\bkill\b/i,
	/\bpkill\b/i,
	/\bkillall\b/i,

	// System shutdown
	/\breboot\b/i,
	/\bshutdown\b/i,
	/\bsystemctl\s+(start|stop|restart|enable|disable)/i,
	/\bservice\s+\S+\s+(start|stop|restart)/i,

	// Privilege escalation
	/\bsudo\b/i,
	/\bsu\b/i,

	// Interactive editors (block the terminal)
	/\b(vim?|nano|emacs)\b/i,

	// Git: only block writing to remote or rewriting history
	/\bgit\s+(push|commit)\b/i,

	// Package publishing
	/\bnpm\s+publish\b/i,
	/\byarn\s+publish\b/i,
	/\bpnpm\s+publish\b/i,
];

export function isSafeCommand(command: string): boolean {
	return !DESTRUCTIVE_PATTERNS.some((p) => p.test(command));
}

export interface TodoItem {
	step: number;
	text: string;
	completed: boolean;
}

export function cleanStepText(text: string): string {
	let cleaned = text
		.replace(/\*{1,2}([^*]+)\*{1,2}/g, "$1") // Remove bold/italic
		.replace(/`([^`]+)`/g, "$1") // Remove code
		.replace(
			/^(Use|Run|Execute|Create|Write|Read|Check|Verify|Update|Modify|Add|Remove|Delete|Install)\s+(the\s+)?/i,
			"",
		)
		.replace(/\s+/g, " ")
		.trim();

	if (cleaned.length > 0) {
		cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
	}
	if (cleaned.length > 50) {
		cleaned = `${cleaned.slice(0, 47)}...`;
	}
	return cleaned;
}

export function extractTodoItems(message: string): TodoItem[] {
	const items: TodoItem[] = [];
	const headerMatch = message.match(/\*{0,2}Plan:\*{0,2}\s*\n/i);
	if (!headerMatch) return items;

	const planSection = message.slice(message.indexOf(headerMatch[0]) + headerMatch[0].length);
	const numberedPattern = /^\s*(\d+)[.)]\s+\*{0,2}([^*\n]+)/gm;

	for (const match of planSection.matchAll(numberedPattern)) {
		const text = match[2]
			.trim()
			.replace(/\*{1,2}$/, "")
			.trim();
		if (text.length > 5 && !text.startsWith("`") && !text.startsWith("/") && !text.startsWith("-")) {
			const cleaned = cleanStepText(text);
			if (cleaned.length > 3) {
				items.push({ step: items.length + 1, text: cleaned, completed: false });
			}
		}
	}
	return items;
}

export function extractDoneSteps(message: string): number[] {
	const steps: number[] = [];
	for (const match of message.matchAll(/\[DONE:(\d+)\]/gi)) {
		const step = Number(match[1]);
		if (Number.isFinite(step)) steps.push(step);
	}
	return steps;
}

export function markCompletedSteps(text: string, items: TodoItem[]): number {
	const doneSteps = extractDoneSteps(text);
	for (const step of doneSteps) {
		const item = items.find((t) => t.step === step);
		if (item) item.completed = true;
	}
	return doneSteps.length;
}
