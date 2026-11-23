export interface EditType {
	title: string;
	desc: string;
	time: string;
	cost: string;
}

export const editTypes: EditType[] = [
	{
		title: "Developmental & structural editing",
		desc: "Planning and developing the overall outline and structure of your document/text, and establishing the style and messages that are most appropriate for your intended audience.",
		time: "By agreement",
		cost: "*$120/hr",
	},
	{
		title: "Line editing",
		desc: "Improving your style, language use, and the clarity of your expression.",
		time: "20–30 mins per 350 words (1 page)",
		cost: "*$105/hr",
	},
	{
		title: "Copy editing",
		desc: "Checking the consistency and correctness of your messages, language use, grammar, punctuation, and spelling. Applying agreed style standards and restructuring where needed.",
		time: "20 mins per 350 words (1 page)",
		cost: "*$105/hr",
	},
	{
		title: "Proofreading",
		desc: "Reading and marking up your final draft to fix any problems in formatting, and to correct for any errors introduced since (or mistakes missed during) copy editing.",
		time: "3–5 mins per 350 words (1 page)",
		cost: "*$88/hr",
	},
];
