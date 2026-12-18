# Salesforce Developments

**Hari Mohan Sai Vinay Mavuri** · Service Cloud development portfolio

Start with [credit approval routing](projects/04.md). A support agent requests a credit. The Flow action looks up the appropriate reviewer using Custom Metadata so an administrator can change the thresholds without editing Apex.

![Credit approval desktop demonstration](screenshots/04.png)

## Explore the projects

Download and open [Salesforce-Developments.html](Salesforce-Developments.html) locally. Choose a project, edit the sample or select **Try alternate input**, then select **Reset**. Use fictional data only.

These are independent portfolio exercises. The first ten share one Lightning Web Component. The last three have individual components. Screenshots show the included desktop simulator running the JavaScript rules. They are not captures of an org. The Apex actions are separate from the offline UI.

| Project guide | Screenshot | Example result |
|---|---|---|
| [01 · Case routing](projects/01.md) | [View](screenshots/01.png) | Urgent support |
| [02 · Email intake](projects/02.md) | [View](screenshots/02.png) | Manual review |
| [03 · Caller lookup](projects/03.md) | [View](screenshots/03.png) | 2 possible contacts |
| [04 · Credit approval routing](projects/04.md) | [View](screenshots/04.png) | Service manager |
| [05 · First response SLA](projects/05.md) | [View](screenshots/05.png) | At risk |
| [06 · Duplicate case review](projects/06.md) | [View](screenshots/06.png) | Review case C-104 |
| [07 · API response handling](projects/07.md) | [View](screenshots/07.png) | Retry candidate |
| [08 · Log redaction](projects/08.md) | [View](screenshots/08.png) | Integration timeout |
| [09 · Case handoff draft](projects/09.md) | [View](screenshots/09.png) | Draft for review |
| [10 · Knowledge search](projects/10.md) | [View](screenshots/10.png) | KB-101 · Restore account access |
| [11 · Clinic slot finder](projects/11.md) | [View](screenshots/11.png) | Next opening • 10:30 |
| [12 · Case response clock](projects/12.md) | [View](screenshots/12.png) | At risk • 2h left |
| [13 · Discount advisor](projects/13.md) | [View](screenshots/13.png) | Manager review |

## Run and verify

Use Node 20+ and run `npm test`. The JavaScript tests exercise the decision rules. The optional desktop viewer requires Python 3 and PyQt5 with Node on the path. Run `python tools/viewer.py` or add `--capture` to regenerate the screenshots.

### Sandbox installation

Use a fresh developer sandbox with Salesforce CLI. Review the deployment preview first.

```sh
sf org login web --alias labs --instance-url https://test.salesforce.com
sf project deploy preview --source-dir force-app --target-org labs
sf project deploy start --source-dir force-app --target-org labs --test-level RunSpecifiedTests --tests CreditReviewerTest --tests DiscountRouteTest
```

In Lightning App Builder, create an App Page, add Service Workbench and any of the three mini-lab components, and preview it. Follow each project guide to compare outputs. [Mini-lab details](MINI-LABS.md) include the discount Flow exercise.

### Scope and verification

The simulator uses synthetic data. No customer connections, telephony sessions, live AI calls, record updates or employer assets are included. Each guide describes its limits. Local checks covered 35 JavaScript tests and the desktop alternate and reset paths for all 13 examples. Org deployment, Apex execution and Lightning rendering remain unverified. The HTML copy embeds the rules at build time. Update it and the desktop samples if you change the rules.
