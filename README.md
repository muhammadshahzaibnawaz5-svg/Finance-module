# Finance prototype

Open `index.html` in a browser, or serve this folder with `python -m http.server 8000` and visit `/prototype/finance/` from the repository root.

This is a standalone HTML/CSS/JavaScript prototype with illustrative data. The sidebar has one Finance link; section dashboards open from the top navigation. Click the profile at the bottom of the sidebar to preview Finance officer, Finance head, Director, and another user's limited view. It does not authenticate users or enforce production permissions.

In Receivables, the four summary cards remain above the existing invoice list. The officer can record one payment from an invoice row; it reduces that invoice's balance, appears in its detail history, and is saved in browser local storage. A second recording attempt for that invoice shows “Nothing to record.” Fully settled invoices leave the active All list and remain available under the Paid filter. “Simulate invoice from Quotation/Payments” demonstrates a new invoice arriving for an existing project at the top of the invoice list; Finance does not issue that invoice. The officer can also record sample supplier bills and expense claims. Uploaded proof file contents are not stored.

The Finance head and Director preview includes an approval queue for payout, credit note, and write-off requests. The PKR 1,000,000 Finance head approval limit is illustrative; the Director can approve above it. Approval does not record disbursement or change an invoice balance. The other-user preview shows Sara Ahmed's own commissions and the payment status of her deals only. The top-bar notification menu collects overdue and soon-due invoices, supplier bills due within seven days, projects below the margin threshold, and budget thresholds. Its badge counts unread items; opening an item or choosing “Mark all as read” updates read status locally while keeping the item in the list. Notifications are not delivered. This prototype does not connect to the CRM backend.

The Expenses dashboard has a **Team Expenses** filter for project purchases a team member paid personally. Its sample claim arrives with manager approval, receipt, purchase request, and project cost source. The Finance officer records the approved claim, the Finance head or Director approves its payout within the preview limit, and the officer records the actual repayment separately. The reimbursement does not add the purchase to project cost a second time. This is illustrative local workflow data; claim submission and manager approval originate outside Finance in the production system.

Overview lists and section tables show primary names, amounts and statuses. Record IDs and secondary context are available in their detail dialogs.

The UI follows the existing Leads Figma screen's charcoal navigation, light workspace, bordered white panels, orange selection treatment, and Delta Solar logo. It uses Inter throughout and the requested typography scale.

The responsive layout keeps the same Finance sections on desktop, tablet, and phone. On narrow screens, the sidebar opens over a backdrop, section tabs scroll horizontally, and data-table rows become labeled cards. The role menu, notifications, forms, charts, and dialogs adapt to smaller viewports.
