export type InquiryIntent = 'project' | 'fix';

export const projectTypes = [
	'New business website',
	'Website redesign',
	'Landing page',
	'Ongoing website support',
	'Not sure yet',
] as const;

export const budgets = [
	'Under $1,500',
	'$1,500–$3,000',
	'$3,000–$5,000',
	'$5,000+',
	'Monthly support',
] as const;

export const fixCategories = [
	'Mobile layout or display',
	'Slow website',
	'Broken form, button, or navigation',
	'Content or design changes',
	'Something else',
] as const;
