export interface SampleReportRow {
	country: string;
	rate: string;
	taxable: number;
	vat: number;
	gross: number;
}

export interface SampleRefund {
	orderId: string;
	date: string;
	originalPeriod?: string;
	country: string;
	rate: string;
	taxable: number;
	vat: number;
	gross: number;
}

export interface SampleReviewFlag {
	orderId: string;
	date: string;
	country: string;
	rate: string;
	issue: string;
	detail: string;
}

export const sampleReportRows: readonly SampleReportRow[] = [
	{ country: "Germany", rate: "19%", taxable: 12480, vat: 2371.2, gross: 14851.2 },
	{ country: "France", rate: "20%", taxable: 8920, vat: 1784, gross: 10704 },
	{ country: "Netherlands", rate: "21%", taxable: 6340, vat: 1331.4, gross: 7671.4 },
	{ country: "Spain", rate: "21%", taxable: 4780, vat: 1003.8, gross: 5783.8 },
	{ country: "Ireland", rate: "23%", taxable: 2150, vat: 494.5, gross: 2644.5 }
];

export const sampleReportTotals = {
	taxable: sampleReportRows.reduce((total, row) => total + row.taxable, 0),
	vat: sampleReportRows.reduce((total, row) => total + row.vat, 0),
	gross: sampleReportRows.reduce((total, row) => total + row.gross, 0)
};

export const sameQuarterRefunds: readonly SampleRefund[] = [
	{
		orderId: "#1028",
		date: "22 Aug 2026",
		country: "Germany",
		rate: "19%",
		taxable: -95,
		vat: -18.05,
		gross: -113.05
	},
	{
		orderId: "#1031",
		date: "4 Sep 2026",
		country: "France",
		rate: "20%",
		taxable: -60,
		vat: -12,
		gross: -72
	}
];

export const priorQuarterCorrections: readonly SampleRefund[] = [
	{
		orderId: "#974",
		date: "8 Aug 2026",
		originalPeriod: "Q2 2026",
		country: "France",
		rate: "20%",
		taxable: -210,
		vat: -42,
		gross: -252
	}
];

export const sampleReviewFlags: readonly SampleReviewFlag[] = [
	{
		orderId: "#1042",
		date: "14 Aug 2026",
		country: "Spain",
		rate: "21%",
		issue: "Missing VAT line",
		detail: "€64.00 taxable order"
	},
	{
		orderId: "#1057",
		date: "21 Sep 2026",
		country: "Ireland",
		rate: "23%",
		issue: "Unresolved refund",
		detail: "€150.00 gross refund without a line-level tax breakdown"
	}
];

const amountFormatter = new Intl.NumberFormat("en-US", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
});

export function formatSampleAmount(value: number): string {
	return amountFormatter.format(value);
}
