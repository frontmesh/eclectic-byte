---
title: "How to prepare a Shopify OSS VAT report by country and rate"
description: "Build two Excel tables from Shopify records to review quarterly OSS sales and VAT by country and rate, plus corrections to earlier returns."
publishedAt: 2026-12-15
author: "Eclectic Byte"
slug: how-to-prepare-a-shopify-oss-vat-report-by-country-and-rate
---

In this fictional Q3 2026 OSS report, a Shopify store has sales to France and the Netherlands and a refund for part of a French sale reported in Q2 2026.

## Taxable sales and VAT for Q3 2026

<div class="post-table" role="region" aria-labelledby="taxable-sales-and-vat-for-q3-2026" tabindex="0">

| Destination country | VAT rate | Taxable amount | VAT |
| --- | ---: | ---: | ---: |
| France | 20% | €300 | €60 |
| Netherlands | 21% | €200 | €42 |

</div>

## Corrections reported in Q3 2026

<div class="post-table" role="region" aria-labelledby="corrections-reported-in-q3-2026" tabindex="0">

| Destination country | Original quarter | Taxable amount change | VAT change |
| --- | --- | ---: | ---: |
| France | Q2 2026 | −€50 | −€10 |

</div>

The refund reduces France’s Q2 VAT by €10. France’s Q3 sales still show €60 of VAT. Keep the €50 change in taxable amount so you can trace the refund back to the sale. For Part 3 of the OSS return, use the destination country, original quarter and total VAT correction. If you dispatch goods from more than one EU country, keep the dispatch country for the sales breakdown in Part 2. [European Commission guidance on OSS returns](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop/declare-and-pay-oss_en)

## Shopify records to pull

Pull the quarter’s sales and refunds, then look up the original order for every refund. A July refund can belong to a sale that never appears in your July order export. Use your earlier OSS working papers to confirm the quarter in which you reported the sale.

Use the standard orders CSV for order-level checks. `Id` identifies the order, `Name` is the order number you see in Shopify, and `Created at`, `Shipping Country` and `Currency` give you order context. `Taxes` and `Refunded Amount` are order-level totals. Shopify documents up to five `Tax # Name` and `Tax # Value` pairs for line tax names and amounts. There’s no dedicated numeric VAT rate column. In the separate transaction history CSV, `Kind` and `Status` help you find successful refunds, `Created At` dates the transaction, and `Order` links it back to the sale. `Amount` and `Currency` give you the payment amount and currency. For the report you still need the taxable amount and VAT refunded on each affected item or shipping line. [Shopify’s export field reference](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders)

- **Sales.** Get the order and line IDs, the sale date from your VAT records, and the destination and dispatch countries. Use the original sale amounts before refunds, with line and order discounts allocated to the affected lines. Include taxable shipping. Shopify’s detailed records give you the numeric rate in `TaxLine.rate` and the VAT amount in `TaxLine.priceSet`. If an amount includes VAT, subtract the recorded VAT to get the taxable amount. [Shopify line items](https://shopify.dev/docs/api/admin-graphql/latest/objects/LineItem), [Shopify tax lines](https://shopify.dev/docs/api/admin-graphql/latest/objects/TaxLine)
- **Refunds.** Get the refund ID and date, the original order and line IDs, and the refunded taxable amount and VAT for each affected line. Use the country and rate from the original sale. Shopify links refund items to their original lines and provides `subtotalSet` and `totalTaxSet`. Refunded shipping has separate subtotal and tax fields. If a refund has no usable breakdown, check the credit note or equivalent record before assigning it to a rate. [Shopify refunds](https://shopify.dev/docs/api/admin-graphql/latest/objects/Refund), [refund items](https://shopify.dev/docs/api/admin-graphql/latest/objects/RefundLineItem), [refunded shipping](https://shopify.dev/docs/api/admin-graphql/latest/objects/RefundShippingLine)

## One Excel table for sales and refunds

Keep the raw exports on their own sheets. On a sheet called `Detail`, use one row per sale or refund component at its VAT rate. Use a single header row with these columns.

- **Source** — `Order ID`, `Line ID`, `Refund ID`, `Sale date`, `Refund date`, `Destination country`, `Dispatch country`, `VAT rate`, `Currency`.
- **Amounts** — `Taxable amount`, `VAT`. Enter sales as positive numbers and refunds as negative numbers. Enter the rate as `20%`, for example, so Excel stores it as a numeric percentage. Sum amounts in one currency at a time.
- **Reporting** — `Report quarter`, `Original quarter`, `Return section`, `OSS status`. Use year and quarter together. `Report quarter` is the sale quarter for sales and the adjustment quarter for refunds. For a refund, use the original sale’s quarter in `Original quarter`. Mark checked OSS rows `Include`, out-of-scope rows `Exclude`, and unresolved rows `Review`.

Use `Current sales` for sales and for refunds against sales in that same quarter. If the example refund had been against a Q3 sale, its two negative amounts would bring France’s 20% row down to €250 taxable and €50 VAT. For a refund against a sale already reported in an earlier quarter, use `Prior corrections`. The French refund row in the example has `Q3 2026` as its `Report quarter` and `Q2 2026` as its `Original quarter`.

## Two PivotTables from `Detail`

Format `Detail` as an Excel table and use **Insert → PivotTable** to create two PivotTables from it. Set both amount fields to **Sum** and put **Values** in **Columns** so the amounts appear side by side. [Microsoft’s PivotTable instructions](https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data)

- **Current sales** — In **Rows**, put `Destination country` then `VAT rate`. In **Values**, put `Taxable amount` and `VAT`. In **Filters**, set `Report quarter` to `Q3 2026`, `Return section` to `Current sales`, `OSS status` to `Include` and `Currency` to `EUR`. Add `Dispatch country` as the first row field if you need the split by dispatch country.
- **Prior corrections** — In **Rows**, put `Destination country` then `Original quarter`. In **Values**, put `Taxable amount` and `VAT`. Use the same filters and change `Return section` to `Prior corrections`.

To give each row field its own column, choose **Design → Report Layout → Show in Tabular Form**. [Microsoft’s layout instructions](https://support.microsoft.com/en-us/excel/design-the-layout-and-format-of-a-pivottable)

## Tie the totals back to Shopify

Refresh both pivots. Compare sales VAT by order ID with Shopify’s `Taxes` totals for the same orders and currency. Count `Taxes` once per `Id` and account for any tax outside OSS. Match the refunded taxable amount and VAT to the source by refund ID, and check the original quarter against the prior working papers. In the example, those checks should account for €102 of sales VAT and a separate −€10 VAT correction. If the figures differ, check quarter cutoffs, taxable shipping, discounts, duplicate rows and currency. Review any rows marked `Review` before using the totals.

VatLoom builds the working papers from your connected Shopify store. It groups taxable amounts and VAT by destination country and rate, shows refund corrections, and exports Excel or CSV files in your store currency. Importing a standard Shopify orders CSV gives you a reconciliation preview only. [VatLoom on the Shopify App Store](https://apps.shopify.com/vatloom-oss-vat-reports)
